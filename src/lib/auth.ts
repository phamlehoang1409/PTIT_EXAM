import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from './constants';
import { isDemoModeEnabled, isSupabaseConfigured } from './env';
import { verifySessionToken } from './security';
import { getDemoDb } from './demo-store';
import { createSupabaseServerClient } from './supabase/server';
import type { User } from '@/types/database';

export async function getCurrentUser(): Promise<User | null> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user: authUser },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !authUser) return null;

      let { data: profile, error: profileError } = await supabase
        .from('users')
        .select('id, full_name, student_id, email, role, faculty_id, status, created_at, avatar_url')
        .eq('id', authUser.id)
        .single();

      // Fallback cleanly if avatar_url column hasn't been migrated yet
      if (profileError && profileError.message?.toLowerCase().includes('avatar_url')) {
        const retry = await supabase
          .from('users')
          .select('id, full_name, student_id, email, role, faculty_id, status, created_at')
          .eq('id', authUser.id)
          .single();
        profile = retry.data ? { ...retry.data, avatar_url: null } : null;
        profileError = retry.error;
      }

      if (profileError || !profile || profile.status === 'locked') {
        return null;
      }
      return profile as User;
    } catch {
      return null;
    }
  }

  if (isDemoModeEnabled()) {
    const cookieStore = await cookies();
    const rawCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const payload = verifySessionToken(rawCookie);
    if (!payload) return null;

    const db = getDemoDb();
    const found = db.users.find((u) => u.id === payload.userId);
    if (!found || found.status === 'locked') return null;

    const { password_hash: _ignored, ...safeUser } = found;
    return safeUser;
  }

  return null;
}

export async function requireAuth(): Promise<
  { user: User; error: null } | { user: null; error: NextResponse }
> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      user: null,
      error: NextResponse.json(
        { error: 'Bạn cần đăng nhập bằng tài khoản PTIT để thực hiện thao tác này.' },
        { status: 401 }
      ),
    };
  }
  return { user, error: null };
}

export async function requireAdmin(): Promise<
  { user: User; error: null } | { user: null; error: NextResponse }
> {
  const auth = await requireAuth();
  if (auth.error) return auth;
  if (auth.user.role !== 'admin') {
    return {
      user: null,
      error: NextResponse.json(
        { error: 'Truy cập bị từ chối. Chỉ Quản trị viên (Admin) mới có quyền thực hiện.' },
        { status: 403 }
      ),
    };
  }
  return { user: auth.user, error: null };
}

export function attachSessionCookie(res: NextResponse, token: string): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}
