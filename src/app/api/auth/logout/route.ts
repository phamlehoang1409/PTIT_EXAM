import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/lib/env';
import { clearSessionCookie } from '@/lib/auth';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST() {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut();
    } catch {
      // Proceed clearing local cookie
    }
  }
  const res = NextResponse.json({ message: 'Đã đăng xuất khỏi PTIT Exam Hub.' });
  clearSessionCookie(res);
  return res;
}
