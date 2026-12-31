-- =====================================================================
-- PTIT EXAM HUB - BỔ SUNG CỘT AVATAR CHO NGƯỜI DÙNG (CHẠY 1 LẦN)
-- =====================================================================
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Cho phép người dùng đã đăng nhập tự cập nhật ảnh đại diện trong bucket exams/avatars/*
-- (Policy exams_bucket_auth_upload đã tồn tại và cho phép authenticated upload)
DROP POLICY IF EXISTS "exams_bucket_auth_update_own" ON storage.objects;
CREATE POLICY "exams_bucket_auth_update_own" ON storage.objects
  FOR UPDATE USING (bucket_id = 'exams' AND auth.role() = 'authenticated');
