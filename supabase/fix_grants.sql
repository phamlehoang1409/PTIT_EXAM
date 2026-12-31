-- =====================================================================
-- PTIT Exam Hub - Sửa quyền truy cập bảng (GRANT) cho Supabase
-- Chạy file này trong Supabase SQL Editor nếu gặp lỗi 42501 permission denied
-- =====================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Cho phép khách (anon) đọc danh mục công khai (RLS vẫn kiểm soát dòng dữ liệu)
GRANT SELECT ON public.faculties TO anon, authenticated;
GRANT SELECT ON public.subjects TO anon, authenticated;
GRANT SELECT ON public.exams TO anon, authenticated;
GRANT SELECT ON public.comments TO anon, authenticated;

-- Cho phép người dùng đã đăng nhập thao tác (RLS sẽ chặn student sửa/xóa trái phép)
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faculties TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.subjects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exams TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.users TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.favorites TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.comments TO authenticated;

-- Cho phép gọi các hàm RPC an toàn
GRANT EXECUTE ON FUNCTION public.increment_download_count(UUID) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_ptit_email(TEXT) TO anon, authenticated;
