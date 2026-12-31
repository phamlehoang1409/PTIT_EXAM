import { NextRequest, NextResponse } from 'next/server';
import { resendOtpSchema } from '@/lib/validation';
import { getSiteUrl, isSupabaseConfigured } from '@/lib/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { checkRateLimit, verifySameOrigin } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const originErr = verifySameOrigin(req);
  if (originErr) return originErr;
  const rateErr = checkRateLimit(req, 'auth-resend', 3, 5 * 60_000);
  if (rateErr) return rateErr;

  try {
    const body = await req.json();
    const parsed = resendOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Email PTIT không hợp lệ.' },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: 'Chưa cấu hình Supabase Auth để gửi email OTP.' },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: parsed.data.email.trim().toLowerCase(),
      options: {
        emailRedirectTo: `${getSiteUrl()}/api/auth/callback`,
      },
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            error.message?.toLowerCase().includes('rate')
              ? 'Bạn gửi yêu cầu quá nhanh. Vui lòng chờ 60 giây rồi thử lại.'
              : error.message || 'Không thể gửi lại mã xác nhận.',
        },
        { status: 429 }
      );
    }

    return NextResponse.json({
      message: `Đã gửi lại email xác nhận về hộp thư ${parsed.data.email}.`,
    });
  } catch {
    return NextResponse.json({ error: 'Không thể gửi lại mã OTP.' }, { status: 400 });
  }
}
