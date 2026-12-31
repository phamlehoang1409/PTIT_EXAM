import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, requireAuth } from '@/lib/auth';
import { createComment, getExamById, listComments } from '@/lib/repository';
import { commentSchema } from '@/lib/validation';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const viewer = await getCurrentUser();
  const exam = await getExamById(id, viewer);
  if (!exam) {
    return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
  }
  const comments = await listComments(id);
  return NextResponse.json({ data: comments });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const exam = await getExamById(id, auth.user);
    if (!exam) {
      return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
    }
    const body = await req.json();
    const parsed = commentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Nội dung bình luận không hợp lệ.' },
        { status: 400 }
      );
    }

    const created = await createComment({
      exam_id: id,
      user_id: auth.user.id,
      content: parsed.data.content,
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể gửi bình luận.' },
      { status: 400 }
    );
  }
}
