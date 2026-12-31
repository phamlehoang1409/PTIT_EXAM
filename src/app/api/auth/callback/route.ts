import { NextRequest, NextResponse } from 'next/server';
import { isPtitEmail } from '@/lib/validation';
import { isSupabaseConfigured } from '@/lib/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams, origin } = new URL(req.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') || '/exams';
  const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : '/exams';

  if (code && isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error || !data.user) {
      return NextResponse.redirect(`${origin}/login?error=oauth_failed`);
    }

    if (!data.user.email || !isPtitEmail(data.user.email)) {
      await supabase.auth.signOut();
      return NextResponse.redirect(`${origin}/login?error=invalid_ptit_domain`);
    }
  }

  return NextResponse.redirect(`${origin}${safeNext}`);
}
