import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { deleteSubject, updateSubject } from '@/lib/repository';
import { subjectSchema } from '@/lib/validation';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = subjectSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Dữ liệu cập nhật môn học không hợp lệ.' },
        { status: 400 }
      );
    }
    const updated = await updateSubject(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Không tìm thấy môn học.' }, { status: 404 });
    }
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể cập nhật môn học.' },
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
  const ok = await deleteSubject(id);
  if (!ok) {
    return NextResponse.json({ error: 'Không tìm thấy môn học để xóa.' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Đã xóa môn học thành công.' });
}
