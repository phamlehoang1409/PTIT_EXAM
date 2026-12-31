import { NextRequest, NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validation';
import { isDemoModeEnabled, isSupabaseConfigured } from '@/lib/env';
import { signSessionToken, verifyPassword } from '@/lib/security';
import { attachSessionCookie } from '@/lib/auth';
import { getDemoDb } from '@/lib/demo-store';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { checkRateLimit, verifySameOrigin } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const originErr = verifySameOrigin(req);
  if (originErr) return originErr;
  const rateErr = checkRateLimit(req, 'auth-login', 8, 60_000);
  if (rateErr) return rateErr;

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Thông tin đăng nhập không hợp lệ.',
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    const normalizedEmail = email.toLowerCase().trim();

    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (error || !data.user) {
        return NextResponse.json(
          { error: 'Email PTIT hoặc mật khẩu không chính xác.' },
          { status: 401 }
        );
      }

      const { data: profile } = await supabase
        .from('users')
        .select('id, full_name, student_id, email, role, faculty_id, status, created_at')
        .eq('id', data.user.id)
        .single();

      if (profile?.status === 'locked') {
        await supabase.auth.signOut();
        return NextResponse.json(
          { error: 'Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên.' },
          { status: 403 }
        );
      }

      return NextResponse.json({
        message: 'Đăng nhập thành công.',
        user: profile,
      });
    }

    if (isDemoModeEnabled()) {
      const db = getDemoDb();
      const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'Email PTIT hoặc mật khẩu không chính xác.' },
          { status: 401 }
        );
      }
      if (user.status === 'locked') {
        return NextResponse.json(
          { error: 'Tài khoản của bạn đã bị khóa. Vui lòng liên hệ Quản trị viên.' },
          { status: 403 }
        );
      }
      const ok = await verifyPassword(password, user.password_hash);
      if (!ok) {
        return NextResponse.json(
          { error: 'Email PTIT hoặc mật khẩu không chính xác.' },
          { status: 401 }
        );
      }

      const token = signSessionToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });
      const { password_hash: _ignored, ...safeUser } = user;
      const res = NextResponse.json({
        message: 'Đăng nhập thành công.',
        user: safeUser,
        demoMode: true,
      });
      attachSessionCookie(res, token);
      return res;
    }

    return NextResponse.json(
      { error: 'Hệ thống xác thực Supabase chưa được cấu hình.' },
      { status: 503 }
    );
  } catch {
    return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  }
}
