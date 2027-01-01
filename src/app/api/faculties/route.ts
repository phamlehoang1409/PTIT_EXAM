import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { createFaculty, listFaculties } from '@/lib/repository';
import { facultySchema } from '@/lib/validation';

export async function GET() {
  try {
    const data = await listFaculties();
    return NextResponse.json(
      { data },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
    );
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : (err as { message?: string })?.message || 'Không thể tải danh sách khoa.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = facultySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Dữ liệu khoa không hợp lệ.' },
        { status: 400 }
      );
    }
    const created = await createFaculty(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể tạo khoa mới.' },
      { status: 400 }
    );
  }
}
