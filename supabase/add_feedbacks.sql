-- =====================================================================
-- PTIT Exam Hub — Đóng góp ý kiến & Báo lỗi
-- Chạy 1 lần trong Supabase SQL Editor (an toàn khi chạy lại)
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.feedbacks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  author_email TEXT,
  category TEXT NOT NULL CHECK (category IN ('Góp ý tính năng', 'Báo lỗi web', 'Yêu cầu môn học', 'Khác')),
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_feedbacks_created_at
  ON public.feedbacks (created_at DESC);

ALTER TABLE public.feedbacks ENABLE ROW LEVEL SECURITY;


DROP POLICY IF EXISTS "Anyone can submit feedback" ON public.feedbacks;
CREATE POLICY "Anyone can submit feedback"
  ON public.feedbacks
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users read own or admin reads all feedbacks" ON public.feedbacks;
CREATE POLICY "Users read own or admin reads all feedbacks"
  ON public.feedbacks
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

DROP POLICY IF EXISTS "Admins update feedbacks" ON public.feedbacks;
CREATE POLICY "Admins update feedbacks"
  ON public.feedbacks
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

GRANT INSERT ON public.feedbacks TO anon, authenticated;
GRANT SELECT, UPDATE ON public.feedbacks TO authenticated;
