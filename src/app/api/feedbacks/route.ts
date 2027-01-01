import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser, requireAdmin } from '@/lib/auth';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { checkRateLimit, verifySameOrigin } from '@/lib/rate-limit';

const feedbackSchema = z.object({
  category: z.enum(['Góp ý tính năng', 'Báo lỗi web', 'Yêu cầu môn học', 'Khác']),
  content: z
    .string()
    .trim()
    .min(5, 'Nội dung góp ý cần ít nhất 5 ký tự.')
    .max(1500, 'Nội dung góp ý tối đa 1500 ký tự.'),
  author_name: z.string().trim().max(80).optional(),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ data: [] });
  }
  try {
    const supabase = await createSupabaseServerClient();
    const query = supabase
      .from('feedbacks')
      .select('id, user_id, author_name, author_email, category, content, status, created_at')
      .order('created_at', { ascending: false })
      .limit(50);

    const { data, error } =
      user.role === 'admin' ? await query : await query.eq('user_id', user.id);

    if (error) {
      return NextResponse.json({ data: [] });
    }
    return NextResponse.json({ data: data ?? [] });
  } catch {
    return NextResponse.json({ data: [] });
  }
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Origin không hợp lệ.' }, { status: 403 });
  }
  const rateErr = checkRateLimit(request, 'feedback-post', 10, 60_000);
  if (rateErr) return rateErr;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON không hợp lệ.' }, { status: 400 });
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Dữ liệu không hợp lệ.' },
      { status: 400 }
    );
  }

  const user = await getCurrentUser();
  const authorName =
    user?.full_name || parsed.data.author_name?.trim() || 'Sinh viên PTIT';

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('feedbacks')
      .insert({
        user_id: user?.id ?? null,
        author_name: authorName,
        author_email: user?.email ?? null,
        category: parsed.data.category,
        content: parsed.data.content,
        status: 'pending',
      })
      .select('id, author_name, category, content, status, created_at')
      .single();

    if (error) {
      // Fallback gracefully if SQL table hasn't been created yet
      return NextResponse.json({
        savedToDb: false,
        data: {
          id: `local-${Date.now()}`,
          author_name: authorName,
          category: parsed.data.category,
          content: parsed.data.content,
          status: 'pending',
          created_at: new Date().toISOString(),
        },
        message: 'Đã ghi nhận ý kiến của bạn!',
      });
    }

    return NextResponse.json({
      savedToDb: true,
      data,
      message: 'Cảm ơn bạn đã đóng góp ý kiến cho PTIT Exam Hub!',
    });
  } catch {
    return NextResponse.json({
      savedToDb: false,
      message: 'Đã ghi nhận ý kiến của bạn!',
    });
  }
}

export async function PATCH(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Origin không hợp lệ.' }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id, status } = (await request.json().catch(() => ({}))) as {
    id?: string;
    status?: 'pending' | 'reviewed';
  };
  if (!id || (status !== 'pending' && status !== 'reviewed')) {
    return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from('feedbacks').update({ status }).eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
