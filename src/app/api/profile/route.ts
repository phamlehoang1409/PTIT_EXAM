import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAuth } from '@/lib/auth';
import { isDemoModeEnabled, isSupabaseConfigured } from '@/lib/env';
import { getDemoDb } from '@/lib/demo-store';
import { getSupabaseDataClient } from '@/lib/supabase/server';
import { fullNameSchema, safeUrlSchema, studentIdSchema } from '@/lib/validation';

const updateProfileSchema = z.object({
  full_name: fullNameSchema.optional(),
  student_id: studentIdSchema.nullable().optional().or(z.literal('')),
  faculty_id: z.string().uuid('Khoa/ngành không hợp lệ.').nullable().optional().or(z.literal('')),
  avatar_url: safeUrlSchema.nullable().optional().or(z.literal('')),
});

export async function GET() {
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  return NextResponse.json({ data: auth.user });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Thông tin hồ sơ không hợp lệ.' },
        { status: 400 }
      );
    }

    const payload: Record<string, string | null> = {};
    if (parsed.data.full_name !== undefined) payload.full_name = parsed.data.full_name;
    if (parsed.data.student_id !== undefined) payload.student_id = parsed.data.student_id || null;
    if (parsed.data.faculty_id !== undefined) payload.faculty_id = parsed.data.faculty_id || null;
    if (parsed.data.avatar_url !== undefined) payload.avatar_url = parsed.data.avatar_url || null;

    if (Object.keys(payload).length === 0) {
      return NextResponse.json({ data: auth.user });
    }

    if (isSupabaseConfigured()) {
      const supabase = await getSupabaseDataClient();
      let { data, error } = await supabase
        .from('users')
        .update(payload)
        .eq('id', auth.user.id)
        .select('id, full_name, student_id, email, role, faculty_id, status, created_at, avatar_url')
        .single();

      if (error && error.message?.toLowerCase().includes('avatar_url') && payload.avatar_url === undefined) {
        const retry = await supabase
          .from('users')
          .update(payload)
          .eq('id', auth.user.id)
          .select('id, full_name, student_id, email, role, faculty_id, status, created_at')
          .single();
        data = retry.data ? { ...retry.data, avatar_url: null } : null;
        error = retry.error;
      }

      if (error) {
        if (error.message?.toLowerCase().includes('avatar_url')) {
          return NextResponse.json(
            { error: 'Chưa thêm cột avatar_url trên Supabase. Vui lòng chạy file supabase/add_avatar.sql.' },
            { status: 400 }
          );
        }
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({
        message: 'Đã cập nhật hồ sơ thành công.',
        data,
      });
    }

    if (isDemoModeEnabled()) {
      const db = getDemoDb();
      const idx = db.users.findIndex((u) => u.id === auth.user.id);
      if (idx === -1) return NextResponse.json({ error: 'Không tìm thấy tài khoản.' }, { status: 404 });
      db.users[idx] = { ...db.users[idx], ...payload };
      const { password_hash: _ignored, ...safeUser } = db.users[idx];
      return NextResponse.json({ message: 'Đã cập nhật hồ sơ thành công.', data: safeUser });
    }

    return NextResponse.json({ error: 'Hệ thống chưa được cấu hình.' }, { status: 503 });
  } catch {
    return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  }
}
