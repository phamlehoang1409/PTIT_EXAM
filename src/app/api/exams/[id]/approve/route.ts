import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { updateExam } from '@/lib/repository';
import { examApprovalSchema } from '@/lib/validation';
import type { ApprovalStatus } from '@/types/database';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = examApprovalSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Trạng thái duyệt không hợp lệ.' },
        { status: 400 }
      );
    }

    const updated = await updateExam(id, {
      approval_status: parsed.data.approval_status as ApprovalStatus,
    });
    if (!updated) {
      return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
    }
    return NextResponse.json({
      message:
        parsed.data.approval_status === 'approved'
          ? 'Đã duyệt và xuất bản đề thi.'
          : parsed.data.approval_status === 'rejected'
          ? 'Đã từ chối đề thi.'
          : 'Đã chuyển đề thi về trạng thái chờ duyệt.',
      data: updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể cập nhật trạng thái duyệt.' },
      { status: 400 }
    );
  }
}
