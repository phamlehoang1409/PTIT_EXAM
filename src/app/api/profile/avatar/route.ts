import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { getStorageBucket, isDemoModeEnabled, isSupabaseConfigured } from '@/lib/env';
import { sanitizeFileName } from '@/lib/security';
import { getDemoDb, newUuid } from '@/lib/demo-store';
import { getSupabaseDataClient } from '@/lib/supabase/server';

const MAX_AVATAR_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  try {
    const formData = await req.formData();
    const file = formData.get('avatar');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Vui lòng chọn file ảnh đại diện.' }, { status: 400 });
    }
    if (file.size <= 0 || file.size > MAX_AVATAR_BYTES) {
      return NextResponse.json({ error: 'Ảnh đại diện phải nhỏ hơn 5MB.' }, { status: 400 });
    }
    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Chỉ hỗ trợ ảnh định dạng PNG, JPG hoặc WEBP.' },
        { status: 400 }
      );
    }

    const safeName = sanitizeFileName(file.name);
    const buffer = Buffer.from(await file.arrayBuffer());

    if (isSupabaseConfigured()) {
      const supabase = await getSupabaseDataClient();
      const bucket = getStorageBucket();
      const path = `avatars/${auth.user.id}-${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(path, buffer, {
        contentType: file.type,
        upsert: true,
      });

      if (uploadError) {
        return NextResponse.json(
          { error: `Không thể tải ảnh đại diện lên Storage: ${uploadError.message}` },
          { status: 500 }
        );
      }

      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(path);
      const avatarUrl = publicUrlData.publicUrl;

      const { error: dbError } = await supabase
        .from('users')
        .update({ avatar_url: avatarUrl })
        .eq('id', auth.user.id);

      if (dbError) {
        if (dbError.message?.toLowerCase().includes('avatar_url')) {
          return NextResponse.json(
            {
              error:
                'Đã tải ảnh lên Storage nhưng bảng users chưa có cột avatar_url. Hãy chạy supabase/add_avatar.sql trong Supabase SQL Editor.',
              avatar_url: avatarUrl,
            },
            { status: 400 }
          );
        }
        return NextResponse.json({ error: dbError.message }, { status: 400 });
      }

      return NextResponse.json({
        message: 'Đã cập nhật ảnh đại diện thành công!',
        avatar_url: avatarUrl,
      });
    }

    if (isDemoModeEnabled()) {
      const db = getDemoDb();
      const fileId = newUuid();
      db.files.set(fileId, {
        id: fileId,
        name: safeName,
        mimeType: file.type,
        data: buffer,
      });
      const avatarUrl = `/api/uploads/${fileId}`;
      const idx = db.users.findIndex((u) => u.id === auth.user.id);
      if (idx >= 0) db.users[idx].avatar_url = avatarUrl;
      return NextResponse.json({
        message: 'Đã cập nhật ảnh đại diện thành công (Demo)!',
        avatar_url: avatarUrl,
      });
    }

    return NextResponse.json({ error: 'Hệ thống lưu trữ chưa được cấu hình.' }, { status: 503 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Lỗi tải ảnh đại diện.' },
      { status: 500 }
    );
  }
}
