import { NextRequest, NextResponse } from 'next/server';
import { getDemoDb } from '@/lib/demo-store';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ fileId: string }> }
) {
  const { fileId } = await context.params;
  const db = getDemoDb();
  const record = db.files.get(fileId);
  if (!record) {
    return NextResponse.json({ error: 'Không tìm thấy file tải lên.' }, { status: 404 });
  }
  const asDownload = new URL(req.url).searchParams.get('download') === '1';
  return new NextResponse(new Uint8Array(record.data), {
    status: 200,
    headers: {
      'Content-Type': record.mimeType,
      'Content-Disposition': `${asDownload ? 'attachment' : 'inline'}; filename="${record.name}"`,
    },
  });
}
