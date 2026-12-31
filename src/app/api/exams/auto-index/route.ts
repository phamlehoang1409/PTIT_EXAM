import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { scanPublicExamSource } from '@/lib/auto-indexer';
import { createExam, listSubjects } from '@/lib/repository';
import { autoIndexRequestSchema } from '@/lib/validation';
import type { ExamType, Semester } from '@/types/database';

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = autoIndexRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Yêu cầu Auto-Indexer không hợp lệ.' },
        { status: 400 }
      );
    }

    const { source_url, action, selected_items } = parsed.data;
    const subjects = await listSubjects();

    if (action === 'scan') {
      const scanResult = await scanPublicExamSource(source_url, subjects);
      return NextResponse.json({
        message: `Đã quét được ${scanResult.candidates.length} tài liệu từ nguồn công khai.`,
        data: scanResult,
      });
    }

    // Import selected candidates after Admin review
    if (!selected_items || selected_items.length === 0) {
      return NextResponse.json(
        { error: 'Vui lòng chọn ít nhất một đề thi đã kiểm duyệt để nhập vào hệ thống.' },
        { status: 400 }
      );
    }

    const imported = [];
    for (const item of selected_items) {
      const created = await createExam({
        title: item.title,
        subject_id: item.subject_id,
        academic_year: item.academic_year,
        semester: item.semester as Semester,
        exam_type: item.exam_type as ExamType,
        file_url: item.file_url,
        storage_provider: item.storage_provider,
        answer_file_url: null,
        uploaded_by: auth.user.id,
        approval_status: 'approved',
      });
      imported.push(created);
    }

    return NextResponse.json(
      {
        message: `Đã đồng bộ thành công ${imported.length} đề thi vào kho PTIT Exam Hub.`,
        data: imported,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Auto-Indexer gặp lỗi khi xử lý nguồn.' },
      { status: 400 }
    );
  }
}
