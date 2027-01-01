import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, requireAuth } from '@/lib/auth';
import { createExam, listExams } from '@/lib/repository';
import { createExamSchema, examQuerySchema } from '@/lib/validation';
import type { ExamType, Semester, StorageProvider } from '@/types/database';

export async function GET(req: NextRequest) {
  try {
    const viewer = await getCurrentUser();
    const { searchParams } = new URL(req.url);
    const rawParams = Object.fromEntries(searchParams.entries());
    const parsed = examQuerySchema.safeParse(rawParams);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Tham số tìm kiếm không hợp lệ.' },
        { status: 400 }
      );
    }

    const q = parsed.data;
    const result = await listExams(
      {
        q: q.q || undefined,
        faculty_id: q.faculty_id || undefined,
        subject_id: q.subject_id || undefined,
        subject_code: q.subject_code || undefined,
        academic_year: q.academic_year || undefined,
        semester: (q.semester || undefined) as Semester | undefined,
        exam_type: (q.exam_type || undefined) as ExamType | undefined,
        has_answer: (q.has_answer || undefined) as 'true' | 'false' | undefined,
        approval_status: q.approval_status || undefined,
        favorites_only: q.favorites_only === 'true',
        sort: q.sort,
        page: q.page,
        limit: q.limit,
      },
      viewer
    );

    const isPublicRead =
      !viewer &&
      q.favorites_only !== 'true' &&
      (!q.approval_status || q.approval_status === 'approved');

    return NextResponse.json(result, {
      headers: isPublicRead
        ? { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' }
        : undefined,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể tải danh sách đề thi.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createExamSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Dữ liệu đề thi không hợp lệ.',
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    // Student contributions ALWAYS start as 'pending'; Admins can choose auto-approve
    const initialStatus =
      auth.user.role === 'admin' && body?.auto_approve === true ? 'approved' : 'pending';

    const created = await createExam({
      title: parsed.data.title,
      subject_id: parsed.data.subject_id,
      academic_year: parsed.data.academic_year,
      semester: parsed.data.semester as Semester,
      exam_type: parsed.data.exam_type as ExamType,
      file_url: parsed.data.file_url,
      storage_provider: parsed.data.storage_provider as StorageProvider,
      answer_file_url: parsed.data.answer_file_url || null,
      uploaded_by: auth.user.id,
      approval_status: initialStatus,
    });

    return NextResponse.json(
      {
        message:
          initialStatus === 'approved'
            ? 'Đã đăng tải và xuất bản đề thi thành công.'
            : 'Đã gửi đóng góp đề thi. Đề thi đang chờ Quản trị viên kiểm duyệt.',
        data: created,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể tạo đề thi.' },
      { status: 400 }
    );
  }
}
