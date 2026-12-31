-- =====================================================================
-- PTIT EXAM HUB - GIAI ĐOẠN 1: SCHEMA, RLS, STORAGE BUCKET & SEED DATA
-- Chạy TOÀN BỘ file này 1 lần duy nhất trong Supabase SQL Editor
-- =====================================================================

-- 1. Extensions cần thiết
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- =====================================================================
-- 2. CÁC BẢNG CƠ SỞ DỮ LIỆU (KHÓA NGOẠI & RÀNG BUỘC CHẶT CHẼ)
-- =====================================================================

-- 2.1. Bảng faculties (Khoa / Viện đào tạo PTIT)
CREATE TABLE IF NOT EXISTS public.faculties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL UNIQUE CHECK (char_length(code) BETWEEN 2 AND 20)
);

-- 2.2. Bảng users (Tài khoản người dùng PTIT, liên kết auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  student_id TEXT UNIQUE,
  email TEXT NOT NULL UNIQUE CHECK (
    lower(email) LIKE '%@stu.ptit.edu.vn'
    OR lower(email) LIKE '%@ptit.edu.vn'
  ),
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('admin', 'student')),
  faculty_id UUID REFERENCES public.faculties(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'locked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.3. Bảng subjects (Môn học)
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_code TEXT NOT NULL UNIQUE CHECK (subject_code ~ '^[A-Z]{2,5}[0-9]{3,5}$'),
  name TEXT NOT NULL,
  faculty_id UUID NOT NULL REFERENCES public.faculties(id) ON DELETE RESTRICT,
  credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 10)
);

-- 2.4. Bảng exams (Kho đề thi & tài liệu ôn tập)
CREATE TABLE IF NOT EXISTS public.exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  academic_year TEXT NOT NULL CHECK (academic_year ~ '^[0-9]{4}-[0-9]{4}$'),
  semester TEXT NOT NULL CHECK (semester IN ('HK1', 'HK2', 'HK3')),
  exam_type TEXT NOT NULL CHECK (exam_type IN ('Giữa kỳ', 'Cuối kỳ', 'Đề cương')),
  file_url TEXT NOT NULL,
  storage_provider TEXT NOT NULL DEFAULT 'supabase'
    CHECK (storage_provider IN ('supabase', 'cloudinary', 'gdrive', 'github')),
  answer_file_url TEXT,
  uploaded_by UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  approval_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (approval_status IN ('pending', 'approved', 'rejected')),
  download_count INTEGER NOT NULL DEFAULT 0 CHECK (download_count >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.5. Bảng favorites (Đề thi yêu thích)
CREATE TABLE IF NOT EXISTS public.favorites (
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, exam_id)
);

-- 2.6. Bảng comments (Bình luận / Đánh giá độ chính xác của đề)
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL CHECK (char_length(trim(content)) BETWEEN 2 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =====================================================================
-- 3. CHỈ MỤC TỐI ƯU & FULL-TEXT SEARCH
-- =====================================================================
CREATE INDEX IF NOT EXISTS idx_subjects_faculty ON public.subjects(faculty_id);
CREATE INDEX IF NOT EXISTS idx_subjects_code_trgm ON public.subjects USING GIN (subject_code gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_subjects_name_fts ON public.subjects
  USING GIN (to_tsvector('simple', coalesce(subject_code, '') || ' ' || coalesce(name, '')));

CREATE INDEX IF NOT EXISTS idx_exams_subject ON public.exams(subject_id);
CREATE INDEX IF NOT EXISTS idx_exams_status ON public.exams(approval_status);
CREATE INDEX IF NOT EXISTS idx_exams_year_semester ON public.exams(academic_year, semester);
CREATE INDEX IF NOT EXISTS idx_exams_type ON public.exams(exam_type);
CREATE INDEX IF NOT EXISTS idx_exams_uploaded_by ON public.exams(uploaded_by);
CREATE INDEX IF NOT EXISTS idx_exams_title_fts ON public.exams
  USING GIN (to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(academic_year, '') || ' ' || coalesce(exam_type, '')));

-- =====================================================================
-- 4. HÀM HỖ TRỢ & TRIGGER XÁC THỰC DOMAIN PTIT
-- =====================================================================
CREATE OR REPLACE FUNCTION public.is_ptit_email(email_input TEXT)
RETURNS BOOLEAN
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT lower(trim(email_input)) LIKE '%@stu.ptit.edu.vn'
      OR lower(trim(email_input)) LIKE '%@ptit.edu.vn';
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid()
      AND role = 'admin'
      AND status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION public.increment_download_count(target_exam_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE public.exams
  SET download_count = download_count + 1
  WHERE id = target_exam_id
    AND approval_status = 'approved'
  RETURNING download_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$$;

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_ptit_email(NEW.email) THEN
    RAISE EXCEPTION 'Chỉ chấp nhận email tên miền @stu.ptit.edu.vn hoặc @ptit.edu.vn';
  END IF;

  INSERT INTO public.users (id, full_name, student_id, email, role, status)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', split_part(NEW.email, '@', 1)),
    NULLIF(NEW.raw_user_meta_data ->> 'student_id', ''),
    lower(NEW.email),
    CASE WHEN COALESCE(NEW.raw_app_meta_data ->> 'seed_role', 'student') = 'admin' THEN 'admin' ELSE 'student' END,
    'active'
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

-- =====================================================================
-- 5. ROW LEVEL SECURITY (RLS) — PHÂN QUYỀN ADMIN & STUDENT
-- =====================================================================
ALTER TABLE public.faculties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- faculties: mọi người đọc, chỉ admin thêm/sửa/xóa
DROP POLICY IF EXISTS "faculties_select_all" ON public.faculties;
CREATE POLICY "faculties_select_all" ON public.faculties FOR SELECT USING (true);
DROP POLICY IF EXISTS "faculties_admin_write" ON public.faculties;
CREATE POLICY "faculties_admin_write" ON public.faculties
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- users: tự đọc hồ sơ của mình, admin đọc/cập nhật/xóa toàn bộ
DROP POLICY IF EXISTS "users_select_self_or_admin" ON public.users;
CREATE POLICY "users_select_self_or_admin" ON public.users
  FOR SELECT USING (auth.uid() = id OR public.is_admin());
DROP POLICY IF EXISTS "users_update_self_safe" ON public.users;
CREATE POLICY "users_update_self_safe" ON public.users
  FOR UPDATE USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    public.is_admin()
    OR (
      auth.uid() = id
      AND role = (SELECT u.role FROM public.users u WHERE u.id = auth.uid())
      AND status = (SELECT u.status FROM public.users u WHERE u.id = auth.uid())
    )
  );
DROP POLICY IF EXISTS "users_delete_admin" ON public.users;
CREATE POLICY "users_delete_admin" ON public.users
  FOR DELETE USING (public.is_admin());

-- subjects: mọi người đọc, chỉ admin thêm/sửa/xóa
DROP POLICY IF EXISTS "subjects_select_all" ON public.subjects;
CREATE POLICY "subjects_select_all" ON public.subjects FOR SELECT USING (true);
DROP POLICY IF EXISTS "subjects_admin_write" ON public.subjects;
CREATE POLICY "subjects_admin_write" ON public.subjects
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- exams: student thấy đề đã duyệt hoặc đề do chính mình gửi; admin toàn quyền
DROP POLICY IF EXISTS "exams_select_visible" ON public.exams;
CREATE POLICY "exams_select_visible" ON public.exams
  FOR SELECT USING (
    approval_status = 'approved'
    OR uploaded_by = auth.uid()
    OR public.is_admin()
  );
DROP POLICY IF EXISTS "exams_insert_authenticated" ON public.exams;
CREATE POLICY "exams_insert_authenticated" ON public.exams
  FOR INSERT WITH CHECK (
    auth.uid() IS NOT NULL
    AND uploaded_by = auth.uid()
    AND (public.is_admin() OR approval_status = 'pending')
  );
DROP POLICY IF EXISTS "exams_update_admin" ON public.exams;
CREATE POLICY "exams_update_admin" ON public.exams
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "exams_delete_admin" ON public.exams;
CREATE POLICY "exams_delete_admin" ON public.exams
  FOR DELETE USING (public.is_admin());

-- favorites: người dùng tự quản lý danh sách yêu thích
DROP POLICY IF EXISTS "favorites_select_own" ON public.favorites;
CREATE POLICY "favorites_select_own" ON public.favorites FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "favorites_insert_own" ON public.favorites;
CREATE POLICY "favorites_insert_own" ON public.favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "favorites_delete_own" ON public.favorites;
CREATE POLICY "favorites_delete_own" ON public.favorites FOR DELETE USING (auth.uid() = user_id);

-- comments: mọi người đọc, người dùng đăng nhập thêm, tự xóa hoặc admin xóa
DROP POLICY IF EXISTS "comments_select_all" ON public.comments;
CREATE POLICY "comments_select_all" ON public.comments FOR SELECT USING (true);
DROP POLICY IF EXISTS "comments_insert_auth" ON public.comments;
CREATE POLICY "comments_insert_auth" ON public.comments
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL AND user_id = auth.uid());
DROP POLICY IF EXISTS "comments_delete_own_or_admin" ON public.comments;
CREATE POLICY "comments_delete_own_or_admin" ON public.comments
  FOR DELETE USING (auth.uid() = user_id OR public.is_admin());

-- =====================================================================
-- 5.5. CẤP QUYỀN TRUY CẬP BẢNG (GRANT) CHO ROLE anon & authenticated
-- (RLS ở mục 5 vẫn kiểm soát chặt từng dòng theo admin/student)
-- =====================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON public.faculties TO anon, authenticated;
GRANT SELECT ON public.subjects TO anon, authenticated;
GRANT SELECT ON public.exams TO anon, authenticated;
GRANT SELECT ON public.comments TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.faculties TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.subjects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exams TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.users TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.favorites TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.comments TO authenticated;

GRANT EXECUTE ON FUNCTION public.increment_download_count(UUID) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_ptit_email(TEXT) TO anon, authenticated;

-- =====================================================================
-- 6. SUPABASE STORAGE BUCKET: "exams" (Public read, Authenticated upload)
-- =====================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'exams',
  'exams',
  true,
  20971520, -- 20MB
  ARRAY[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'image/png',
    'image/jpeg',
    'image/webp'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "exams_bucket_public_read" ON storage.objects;
CREATE POLICY "exams_bucket_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'exams');

DROP POLICY IF EXISTS "exams_bucket_auth_upload" ON storage.objects;
CREATE POLICY "exams_bucket_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'exams' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "exams_bucket_admin_update" ON storage.objects;
CREATE POLICY "exams_bucket_admin_update" ON storage.objects
  FOR UPDATE USING (bucket_id = 'exams' AND public.is_admin());

DROP POLICY IF EXISTS "exams_bucket_admin_delete" ON storage.objects;
CREATE POLICY "exams_bucket_admin_delete" ON storage.objects
  FOR DELETE USING (bucket_id = 'exams' AND public.is_admin());

-- =====================================================================
-- 7. SEED DATA: KHOA, MÔN HỌC PTIT & 2 TÀI KHOẢN TEST (ADMIN + STUDENT)
-- =====================================================================

-- 7.1. Các Khoa / Viện
INSERT INTO public.faculties (id, name, code) VALUES
  ('11111111-1111-4111-8111-111111111101', 'Khoa Công nghệ Thông tin 1', 'CNTT'),
  ('11111111-1111-4111-8111-111111111102', 'Khoa An toàn Thông tin', 'ATTT'),
  ('11111111-1111-4111-8111-111111111103', 'Khoa Kỹ thuật Điện tử 1', 'DTVT'),
  ('11111111-1111-4111-8111-111111111104', 'Khoa Quản trị Kinh doanh 1', 'QTKD'),
  ('11111111-1111-4111-8111-111111111105', 'Khoa Cơ bản 1', 'CB')
ON CONFLICT (code) DO NOTHING;

-- 7.2. Các môn học PTIT tiêu biểu
INSERT INTO public.subjects (id, subject_code, name, faculty_id, credits) VALUES
  ('22222222-2222-4222-8222-222222222201', 'INT1340', 'Nhập môn Công nghệ phần mềm', '11111111-1111-4111-8111-111111111101', 3),
  ('22222222-2222-4222-8222-222222222202', 'INT1306', 'Cấu trúc dữ liệu và giải thuật', '11111111-1111-4111-8111-111111111101', 3),
  ('22222222-2222-4222-8222-222222222203', 'INT1313', 'Cơ sở dữ liệu', '11111111-1111-4111-8111-111111111101', 3),
  ('22222222-2222-4222-8222-222222222204', 'INT1332', 'Lập trình hướng đối tượng', '11111111-1111-4111-8111-111111111101', 3),
  ('22222222-2222-4222-8222-222222222205', 'INT1434', 'Lập trình Web', '11111111-1111-4111-8111-111111111101', 3),
  ('22222222-2222-4222-8222-222222222206', 'INT1336', 'Mạng máy tính', '11111111-1111-4111-8111-111111111102', 3),
  ('22222222-2222-4222-8222-222222222207', 'SEC1301', 'Cơ sở an toàn thông tin', '11111111-1111-4111-8111-111111111102', 3),
  ('22222222-2222-4222-8222-222222222208', 'ELE1309', 'Lý thuyết mạch', '11111111-1111-4111-8111-111111111103', 3),
  ('22222222-2222-4222-8222-222222222209', 'BAS1150', 'Triết học Mác - Lênin', '11111111-1111-4111-8111-111111111105', 3),
  ('22222222-2222-4222-8222-222222222210', 'BAS1203', 'Giải tích 1', '11111111-1111-4111-8111-111111111105', 3)
ON CONFLICT (subject_code) DO NOTHING;

-- 7.3. Seed 1 tài khoản Admin & 1 tài khoản Student trong auth.users + public.users
-- Tài khoản Admin:   admin@ptit.edu.vn             / Mật khẩu: Admin@PTIT2026
-- Tài khoản Student: anhth.b22cn045@stu.ptit.edu.vn / Mật khẩu: Student@PTIT2026
DO $$
DECLARE
  v_admin_id UUID := '99999999-9999-4999-8999-999999999901';
  v_student_id UUID := '99999999-9999-4999-8999-999999999902';
  v_cntt_id UUID := '11111111-1111-4111-8111-111111111101';
BEGIN
  -- Seed Admin
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@ptit.edu.vn') THEN
    INSERT INTO auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, confirmation_token, email_change,
      email_change_token_new, recovery_token
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      v_admin_id,
      'authenticated',
      'authenticated',
      'admin@ptit.edu.vn',
      crypt('Admin@PTIT2026', gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"],"seed_role":"admin"}'::jsonb,
      '{"full_name":"TS. Nguyễn Minh Quân","student_id":"GV0012"}'::jsonb,
      now(), now(), '', '', '', ''
    );

    INSERT INTO auth.identities (
      id, user_id, identity_data, provider, provider_id,
      last_sign_in_at, created_at, updated_at
    ) VALUES (
      gen_random_uuid(),
      v_admin_id,
      format('{"sub":"%s","email":"admin@ptit.edu.vn","email_verified":true}', v_admin_id)::jsonb,
      'email',
      v_admin_id::text,
      now(), now(), now()
    )
    ON CONFLICT DO NOTHING;
  END IF;

  -- Đảm bảo hồ sơ admin trong public.users luôn có role = 'admin' và faculty_id
  UPDATE public.users
  SET role = 'admin', faculty_id = v_cntt_id
  WHERE email = 'admin@ptit.edu.vn';

  -- Seed Student
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'anhth.b22cn045@stu.ptit.edu.vn') THEN
    INSERT INTO auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, confirmation_token, email_change,
      email_change_token_new, recovery_token
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      v_student_id,
      'authenticated',
      'authenticated',
      'anhth.b22cn045@stu.ptit.edu.vn',
      crypt('Student@PTIT2026', gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"],"seed_role":"student"}'::jsonb,
      '{"full_name":"Trần Hoàng Anh","student_id":"B22DCCN045"}'::jsonb,
      now(), now(), '', '', '', ''
    );

    INSERT INTO auth.identities (
      id, user_id, identity_data, provider, provider_id,
      last_sign_in_at, created_at, updated_at
    ) VALUES (
      gen_random_uuid(),
      v_student_id,
      format('{"sub":"%s","email":"anhth.b22cn045@stu.ptit.edu.vn","email_verified":true}', v_student_id)::jsonb,
      'email',
      v_student_id::text,
      now(), now(), now()
    )
    ON CONFLICT DO NOTHING;
  END IF;

  UPDATE public.users
  SET faculty_id = v_cntt_id
  WHERE email = 'anhth.b22cn045@stu.ptit.edu.vn';
END $$;

-- 7.4. Ghi chú: Đề thi mẫu (tham chiếu uploaded_by tới admin vừa seed)
INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333301'::uuid,
  'Đề thi Cuối kỳ Nhập môn Công nghệ phần mềm - Đề số 01',
  '22222222-2222-4222-8222-222222222201'::uuid,
  '2024-2025',
  'HK1',
  'Cuối kỳ',
  '/api/exams/33333333-3333-4333-8333-333333333301/file',
  'supabase',
  u.id,
  'approved',
  125
FROM public.users u
WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333302'::uuid,
  'Đề cương ôn tập Triết học Mác - Lênin (Hệ chính quy)',
  '22222222-2222-4222-8222-222222222209'::uuid,
  '2024-2025',
  'HK1',
  'Đề cương',
  '/api/exams/33333333-3333-4333-8333-333333333302/file',
  'supabase',
  u.id,
  'approved',
  210
FROM public.users u
WHERE u.email = 'anhth.b22cn045@stu.ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;
