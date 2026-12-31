import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getDashboardStats } from '@/lib/repository';

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const stats = await getDashboardStats();
    return NextResponse.json({ data: stats });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể tải thống kê hệ thống.' },
      { status: 500 }
    );
  }
}
