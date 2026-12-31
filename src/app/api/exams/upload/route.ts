import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { getStorageBucket, isDemoModeEnabled, isSupabaseConfigured } from '@/lib/env';
import { sanitizeFileName, validateUploadFile } from '@/lib/security';
import { getDemoDb, newUuid } from '@/lib/demo-store';
import { getSupabaseDataClient } from '@/lib/supabase/server';
import { checkRateLimit, verifySameOrigin } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const originErr = verifySameOrigin(req);
  if (originErr) return originErr;
  const rateErr = checkRateLimit(req, 'exam-upload', 10, 5 * 60_000);
  if (rateErr) return rateErr;

  const auth = await requireAuth();
  if (auth.error) return auth.error;

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const kind = String(formData.get('kind') || 'exam');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Vui lòng chọn file đề thi hoặc đáp án.' }, { status: 400 });
    }

    const validation = validateUploadFile({
      size: file.size,
      type: file.type,
      name: file.name,
    });
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const safeName = sanitizeFileName(file.name);
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (isSupabaseConfigured()) {
      const supabase = await getSupabaseDataClient();
      const bucket = getStorageBucket();
      const objectPath = `${kind}/${Date.now()}-${auth.user.id.slice(0, 8)}-${safeName}`;

      const { error } = await supabase.storage.from(bucket).upload(objectPath, buffer, {
        contentType: file.type || 'application/pdf',
        upsert: false,
      });

      if (error) {
        return NextResponse.json(
          { error: `Lỗi tải file lên Supabase Storage: ${error.message}` },
          { status: 500 }
        );
      }

      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(objectPath);
      return NextResponse.json(
        {
          file_url: publicUrlData.publicUrl,
          storage_provider: 'supabase',
          file_name: safeName,
          file_size: file.size,
        },
        { status: 201 }
      );
    }

    if (isDemoModeEnabled()) {
      const db = getDemoDb();
      const fileId = newUuid();
      db.files.set(fileId, {
        id: fileId,
        name: safeName,
        mimeType: file.type || 'application/pdf',
        data: buffer,
      });
      return NextResponse.json(
        {
          file_url: `/api/uploads/${fileId}`,
          storage_provider: 'supabase',
          file_name: safeName,
          file_size: file.size,
          demoMode: true,
        },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { error: 'Kho lưu trữ file (Supabase Storage) chưa được cấu hình.' },
      { status: 503 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể tải file lên.' },
      { status: 500 }
    );
  }
}
