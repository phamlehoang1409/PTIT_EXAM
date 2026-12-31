-- =====================================================================
-- PTIT Exam Hub - Supabase PostgreSQL Schema & Security Policies
-- Chạy file này trong Supabase SQL Editor hoặc bằng Supabase CLI
-- =====================================================================

-- Extensions hỗ trợ UUID, tìm kiếm gần đúng & Full-Text Search
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- =====================================================================
-- 1. Bảng faculties (Khoa / Viện đào tạo)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.faculties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL UNIQUE CHECK (char_length(code) BETWEEN 2 AND 20)
);

-- =====================================================================
-- 2. Bảng users (Người dùng PTIT - liên kết auth.users)
-- =====================================================================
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

-- =====================================================================
-- 3. Bảng subjects (Môn học)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_code TEXT NOT NULL UNIQUE CHECK (subject_code ~ '^[A-Z]{2,5}[0-9]{3,5}$'),
  name TEXT NOT NULL,
  faculty_id UUID NOT NULL REFERENCES public.faculties(id) ON DELETE RESTRICT,
  credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 10)
);

-- =====================================================================
-- 4. Bảng exams (Kho đề thi & tài liệu ôn tập)
-- =====================================================================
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

-- =====================================================================
-- 5. Bảng favorites (Đề thi yêu thích)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.favorites (
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, exam_id)
);

-- =====================================================================
-- 6. Bảng comments (Bình luận / Đánh giá độ chính xác của đề)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL CHECK (char_length(trim(content)) BETWEEN 2 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =====================================================================
-- Chỉ mục tối ưu truy vấn & Full-Text Search PostgreSQL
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

CREATE INDEX IF NOT EXISTS idx_favorites_user ON public.favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_comments_exam ON public.comments(exam_id);

-- =====================================================================
-- Hàm hỗ trợ kiểm tra quyền Admin & tăng lượt tải an toàn
-- =====================================================================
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

CREATE OR REPLACE FUNCTION public.is_ptit_email(email_input TEXT)
RETURNS BOOLEAN
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT lower(trim(email_input)) LIKE '%@stu.ptit.edu.vn'
      OR lower(trim(email_input)) LIKE '%@ptit.edu.vn';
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

-- Trigger tự động tạo hồ sơ public.users khi có người đăng ký qua Supabase Auth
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
    NEW.raw_user_meta_data ->> 'student_id',
    lower(NEW.email),
    'student',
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
-- Row Level Security (RLS)
-- =====================================================================
ALTER TABLE public.faculties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- faculties: mọi người đọc, chỉ admin sửa
CREATE POLICY "faculties_select_all" ON public.faculties FOR SELECT USING (true);
CREATE POLICY "faculties_admin_write" ON public.faculties FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- users: tự đọc hồ sơ của mình, admin đọc/cập nhật toàn bộ
CREATE POLICY "users_select_self_or_admin" ON public.users
  FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "users_update_self_safe" ON public.users
  FOR UPDATE USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    public.is_admin()
    OR (
      auth.uid() = id
      AND role = (SELECT role FROM public.users WHERE id = auth.uid())
      AND status = (SELECT status FROM public.users WHERE id = auth.uid())
    )
  );
CREATE POLICY "users_delete_admin" ON public.users FOR DELETE USING (public.is_admin());

-- subjects: mọi người đọc, chỉ admin thêm/sửa/xóa
CREATE POLICY "subjects_select_all" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "subjects_admin_write" ON public.subjects FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- exams: student thấy đề đã duyệt hoặc đề do chính mình gửi; admin thấy tất cả
CREATE POLICY "exams_select_visible" ON public.exams
  FOR SELECT USING (
    approval_status = 'approved'
    OR uploaded_by = auth.uid()
    OR public.is_admin()
  );
CREATE POLICY "exams_insert_authenticated" ON public.exams
  FOR INSERT WITH CHECK (
    auth.uid() IS NOT NULL
    AND uploaded_by = auth.uid()
    AND (public.is_admin() OR approval_status = 'pending')
  );
CREATE POLICY "exams_update_admin" ON public.exams
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "exams_delete_admin" ON public.exams
  FOR DELETE USING (public.is_admin());

-- favorites: người dùng tự quản lý danh sách yêu thích của mình
CREATE POLICY "favorites_select_own" ON public.favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "favorites_insert_own" ON public.favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "favorites_delete_own" ON public.favorites FOR DELETE USING (auth.uid() = user_id);

-- comments: mọi người đọc bình luận của đề đã duyệt; người dùng đã đăng nhập thêm/xóa bình luận của mình
CREATE POLICY "comments_select_all" ON public.comments FOR SELECT USING (true);
CREATE POLICY "comments_insert_auth" ON public.comments
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL AND user_id = auth.uid());
CREATE POLICY "comments_delete_own_or_admin" ON public.comments
  FOR DELETE USING (auth.uid() = user_id OR public.is_admin());

-- =====================================================================
-- Supabase Storage bucket cho file đề thi & đáp án
-- =====================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'ptit-exams',
  'ptit-exams',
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
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "ptit_exams_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'ptit-exams');

CREATE POLICY "ptit_exams_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'ptit-exams' AND auth.role() = 'authenticated');

CREATE POLICY "ptit_exams_admin_delete" ON storage.objects
  FOR DELETE USING (bucket_id = 'ptit-exams' AND public.is_admin());
