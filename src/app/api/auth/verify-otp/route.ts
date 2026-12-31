import { NextRequest, NextResponse } from 'next/server';
import { verifyOtpSchema } from '@/lib/validation';
import { isSupabaseConfigured } from '@/lib/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = verifyOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Mã xác nhận OTP không hợp lệ.',
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: 'Xác thực OTP qua email chỉ hoạt động khi đã kết nối Supabase Auth.' },
        { status: 400 }
      );
    }

    const { email, token, type } = parsed.data;
    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: token.trim(),
      type: type === 'email' ? 'email' : 'signup',
    });

    if (error || !data.user) {
      return NextResponse.json(
        {
          error:
            error?.message?.toLowerCase().includes('expired')
              ? 'Mã OTP đã hết hạn. Vui lòng bấm "Gửi lại mã xác nhận".'
              : 'Mã xác nhận OTP không đúng. Vui lòng kiểm tra lại email sinh viên PTIT.',
        },
        { status: 400 }
      );
    }

    const { data: profile } = await supabase
      .from('users')
      .select('id, full_name, student_id, email, role, faculty_id, status, created_at')
      .eq('id', data.user.id)
      .single();

    return NextResponse.json({
      message: 'Xác thực email sinh viên PTIT thành công! Bạn đã được đăng nhập.',
      user: profile ?? {
        id: data.user.id,
        email: data.user.email,
        full_name: data.user.user_metadata?.full_name || data.user.email,
        role: 'student',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Không thể xác minh mã OTP.' }, { status: 400 });
  }
}
