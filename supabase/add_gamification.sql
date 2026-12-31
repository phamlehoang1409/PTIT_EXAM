-- =====================================================================
-- PTIT Exam Hub — Gamification, Daily Quests & Real Leaderboard
-- Chạy 1 lần trong Supabase SQL Editor (an toàn khi chạy lại)
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.user_gamification (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  xp INTEGER NOT NULL DEFAULT 0,
  coins INTEGER NOT NULL DEFAULT 50,
  streak INTEGER NOT NULL DEFAULT 0,
  streak_freezes INTEGER NOT NULL DEFAULT 0,
  double_xp_until TIMESTAMPTZ,
  unlocked_badges TEXT[] NOT NULL DEFAULT '{}',
  last_study_date DATE,
  total_downloads INTEGER NOT NULL DEFAULT 0,
  total_quizzes INTEGER NOT NULL DEFAULT 0,
  total_ac INTEGER NOT NULL DEFAULT 0,
  daily_date DATE,
  daily_downloads INTEGER NOT NULL DEFAULT 0,
  daily_quizzes INTEGER NOT NULL DEFAULT 0,
  daily_ac INTEGER NOT NULL DEFAULT 0,
  daily_claimed TEXT[] NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_gamification_xp
  ON public.user_gamification (xp DESC);

ALTER TABLE public.user_gamification ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read leaderboard" ON public.user_gamification;
CREATE POLICY "Public read leaderboard"
  ON public.user_gamification
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Users insert own gamification" ON public.user_gamification;
CREATE POLICY "Users insert own gamification"
  ON public.user_gamification
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users update own gamification" ON public.user_gamification;
CREATE POLICY "Users update own gamification"
  ON public.user_gamification
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

GRANT SELECT ON public.user_gamification TO anon, authenticated;
GRANT INSERT, UPDATE ON public.user_gamification TO authenticated;
