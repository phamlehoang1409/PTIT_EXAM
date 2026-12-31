import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, requireAdmin } from '@/lib/auth';
import { deleteExam, getExamById, updateExam } from '@/lib/repository';
import { updateExamSchema } from '@/lib/validation';
import type { ApprovalStatus, ExamType, Semester, StorageProvider } from '@/types/database';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const viewer = await getCurrentUser();
  const exam = await getExamById(id, viewer);
  if (!exam) {
    return NextResponse.json({ error: 'Không tìm thấy đề thi hoặc bạn không có quyền xem.' }, { status: 404 });
  }
  return NextResponse.json({ data: exam });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateExamSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Dữ liệu cập nhật đề thi không hợp lệ.' },
        { status: 400 }
      );
    }

    const updated = await updateExam(id, {
      ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
      ...(parsed.data.subject_id !== undefined ? { subject_id: parsed.data.subject_id } : {}),
      ...(parsed.data.academic_year !== undefined ? { academic_year: parsed.data.academic_year } : {}),
      ...(parsed.data.semester !== undefined ? { semester: parsed.data.semester as Semester } : {}),
      ...(parsed.data.exam_type !== undefined ? { exam_type: parsed.data.exam_type as ExamType } : {}),
      ...(parsed.data.file_url !== undefined ? { file_url: parsed.data.file_url } : {}),
      ...(parsed.data.storage_provider !== undefined
        ? { storage_provider: parsed.data.storage_provider as StorageProvider }
        : {}),
      ...(parsed.data.answer_file_url !== undefined
        ? { answer_file_url: parsed.data.answer_file_url || null }
        : {}),
      ...(parsed.data.approval_status !== undefined
        ? { approval_status: parsed.data.approval_status as ApprovalStatus }
        : {}),
    });

    if (!updated) {
      return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Cập nhật đề thi thành công.', data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể cập nhật đề thi.' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const ok = await deleteExam(id);
  if (!ok) {
    return NextResponse.json({ error: 'Không tìm thấy đề thi để xóa.' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Đã xóa đề thi thành công.' });
}
