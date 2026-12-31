import { NextRequest, NextResponse } from 'next/server';
import { registerSchema } from '@/lib/validation';
import { isDemoModeEnabled, isSupabaseConfigured, getSiteUrl } from '@/lib/env';
import { hashPassword, signSessionToken } from '@/lib/security';
import { attachSessionCookie } from '@/lib/auth';
import { getDemoDb, newUuid } from '@/lib/demo-store';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { checkRateLimit, verifySameOrigin } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const originErr = verifySameOrigin(req);
  if (originErr) return originErr;
  const rateErr = checkRateLimit(req, 'auth-register', 5, 5 * 60_000);
  if (rateErr) return rateErr;

  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Dữ liệu đăng ký không hợp lệ.',
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const { full_name, student_id, email, password, faculty_id } = parsed.data;
    const normalizedEmail = email.toLowerCase().trim();

    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          emailRedirectTo: `${getSiteUrl()}/api/auth/callback`,
          data: {
            full_name,
            student_id: student_id || null,
            faculty_id: faculty_id || null,
          },
        },
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json(
        {
          message:
            'Đăng ký thành công! Vui lòng kiểm tra hộp thư email PTIT để xác nhận tài khoản.',
          requiresEmailConfirmation: !data.session,
          user: data.user
            ? {
                id: data.user.id,
                email: data.user.email,
                full_name,
                student_id: student_id || null,
                role: 'student',
              }
            : null,
        },
        { status: 201 }
      );
    }

    if (isDemoModeEnabled()) {
      const db = getDemoDb();
      if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return NextResponse.json(
          { error: 'Email PTIT này đã được đăng ký trước đó.' },
          { status: 409 }
        );
      }
      if (student_id && db.users.some((u) => u.student_id === student_id)) {
        return NextResponse.json(
          { error: 'Mã sinh viên này đã tồn tại trên hệ thống.' },
          { status: 409 }
        );
      }

      const passwordHash = await hashPassword(password);
      const userId = newUuid();
      const newUser = {
        id: userId,
        full_name,
        student_id: student_id || null,
        email: normalizedEmail,
        role: 'student' as const,
        faculty_id: faculty_id || null,
        status: 'active' as const,
        created_at: new Date().toISOString(),
        password_hash: passwordHash,
      };
      db.users.push(newUser);

      const token = signSessionToken({
        userId: newUser.id,
        email: newUser.email,
        role: newUser.role,
      });

      const { password_hash: _ignored, ...safeUser } = newUser;
      const res = NextResponse.json(
        {
          message: 'Đăng ký tài khoản sinh viên PTIT thành công (chế độ Demo).',
          user: safeUser,
          demoMode: true,
        },
        { status: 201 }
      );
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
