import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { deleteComment } from '@/lib/repository';

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const ok = await deleteComment(id, auth.user);
  if (!ok) {
    return NextResponse.json(
      { error: 'Không tìm thấy bình luận hoặc bạn không có quyền xóa.' },
      { status: 403 }
    );
  }
  return NextResponse.json({ message: 'Đã xóa bình luận.' });
}
