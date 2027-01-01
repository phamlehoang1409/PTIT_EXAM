import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth';
import { createSupabasePublicClient, createSupabaseServerClient } from '@/lib/supabase/server';
import { verifySameOrigin } from '@/lib/rate-limit';

const syncSchema = z.object({
  xp: z.number().int().min(0).max(1_000_000),
  coins: z.number().int().min(0).max(1_000_000),
  streak: z.number().int().min(0).max(10_000),
  streakFreezes: z.number().int().min(0).max(1_000),
  doubleXpUntil: z.string().nullable(),
  unlockedBadges: z.array(z.string().max(40)).max(20),
  lastStudyDate: z.string().nullable(),
  totalDownloads: z.number().int().min(0).max(1_000_000),
  totalQuizzes: z.number().int().min(0).max(1_000_000),
  totalAc: z.number().int().min(0).max(1_000_000),
  dailyDate: z.string().nullable().optional(),
  dailyDownloads: z.number().int().min(0).max(10_000).optional(),
  dailyQuizzes: z.number().int().min(0).max(10_000).optional(),
  dailyAc: z.number().int().min(0).max(10_000).optional(),
  dailyClaimed: z.array(z.string().max(40)).max(10).optional(),
});

export async function GET() {
  try {
    const publicClient = createSupabasePublicClient();
    const currentUser = await getCurrentUser();

    const { data: rows, error } = await publicClient
      .from('user_gamification')
      .select(
        'user_id, xp, streak, unlocked_badges, users!inner(full_name, student_id, faculties(code))'
      )
      .order('xp', { ascending: false })
      .limit(30);

    if (error) {
      // Table may not be migrated yet — return empty gracefully
      return NextResponse.json({ leaderboard: [], me: null, synced: false });
    }

    let me = null;
    if (currentUser) {
      const supabase = await createSupabaseServerClient();
      const { data: myRow } = await supabase
        .from('user_gamification')
        .select('*')
        .eq('user_id', currentUser.id)
        .maybeSingle();
      me = myRow ?? null;
    }

    const leaderboard = (rows ?? []).map((r: Record<string, unknown>) => {
      const u = (r.users ?? {}) as {
        full_name?: string;
        student_id?: string | null;
        faculties?: { code?: string } | null;
      };
      return {
        id: String(r.user_id),
        name: u.full_name || 'Sinh viên PTIT',
        major: u.faculties?.code || u.student_id || 'PTIT',
        xp: Number(r.xp || 0),
        streak: Number(r.streak || 0),
        badges: Array.isArray(r.unlocked_badges) ? (r.unlocked_badges as string[]) : [],
        isMe: Boolean(currentUser && String(r.user_id) === currentUser.id),
      };
    });

    return NextResponse.json(
      { leaderboard, me, synced: true },
      {
        headers: !currentUser
          ? { 'Cache-Control': 'public, s-maxage=20, stale-while-revalidate=60' }
          : undefined,
      }
    );
  } catch {
    return NextResponse.json({ leaderboard: [], me: null, synced: false });
  }
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Origin không hợp lệ.' }, { status: 403 });
  }

  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON không hợp lệ.' }, { status: 400 });
  }

  const parsed = syncSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const d = parsed.data;
    const { error } = await supabase.from('user_gamification').upsert(
      {
        user_id: currentUser.id,
        xp: d.xp,
        coins: d.coins,
        streak: d.streak,
        streak_freezes: d.streakFreezes,
        double_xp_until: d.doubleXpUntil,
        unlocked_badges: d.unlockedBadges,
        last_study_date: d.lastStudyDate,
        total_downloads: d.totalDownloads,
        total_quizzes: d.totalQuizzes,
        total_ac: d.totalAc,
        daily_date: d.dailyDate ?? null,
        daily_downloads: d.dailyDownloads ?? 0,
        daily_quizzes: d.dailyQuizzes ?? 0,
        daily_ac: d.dailyAc ?? 0,
        daily_claimed: d.dailyClaimed ?? [],
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );

    if (error) {
      return NextResponse.json({ synced: false, error: error.message }, { status: 200 });
    }
    return NextResponse.json({ synced: true });
  } catch {
    return NextResponse.json({ synced: false }, { status: 200 });
  }
}
