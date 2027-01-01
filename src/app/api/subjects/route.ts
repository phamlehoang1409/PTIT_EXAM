import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { createSubject, listSubjects } from '@/lib/repository';
import { subjectSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const faculty_id = searchParams.get('faculty_id') || undefined;
    const q = searchParams.get('q') || undefined;
    const data = await listSubjects({ faculty_id, q });
    return NextResponse.json(
      { data },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
    );
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : (err as { message?: string })?.message || 'Không thể tải danh sách môn học.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = subjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Dữ liệu môn học không hợp lệ.',
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }
    const created = await createSubject(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể thêm môn học.' },
      { status: 400 }
    );
  }
}
