import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { getExamById, toggleFavorite } from '@/lib/repository';

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const exam = await getExamById(id, auth.user);
  if (!exam) {
    return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
  }

  const isFavorited = await toggleFavorite(auth.user.id, id);
  return NextResponse.json({
    is_favorited: isFavorited,
    message: isFavorited ? 'Đã lưu vào danh sách yêu thích.' : 'Đã bỏ lưu khỏi danh sách yêu thích.',
  });
}
