import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { updateUserAdmin } from '@/lib/repository';
import { updateUserAdminSchema } from '@/lib/validation';
import { verifySameOrigin } from '@/lib/rate-limit';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const originErr = verifySameOrigin(req);
  if (originErr) return originErr;

  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateUserAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Dữ liệu cập nhật người dùng không hợp lệ.' },
        { status: 400 }
      );
    }

    if (id === auth.user.id && (parsed.data.status === 'locked' || parsed.data.role === 'student')) {
      return NextResponse.json(
        { error: 'Không thể tự khóa tài khoản hoặc tự hạ quyền Admin của chính mình.' },
        { status: 400 }
      );
    }

    const updated = await updateUserAdmin(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Không tìm thấy người dùng.' }, { status: 404 });
    }
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể cập nhật người dùng.' },
      { status: 400 }
    );
  }
}
