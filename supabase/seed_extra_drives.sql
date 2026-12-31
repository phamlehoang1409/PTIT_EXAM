-- =====================================================================
-- PTIT Exam Hub — Extra Public Google Drive Sources (Lý luận chính trị)
-- Nguồn công khai tổng hợp từ Thợ Dạy PTIT (https://www.thodayptit.com)
-- Chạy an toàn nhiều lần (ON CONFLICT / WHERE NOT EXISTS)
-- =====================================================================

INSERT INTO public.exams (
  title,
  subject_id,
  academic_year,
  semester,
  exam_type,
  file_url,
  storage_provider,
  uploaded_by,
  approval_status,
  download_count
)
SELECT
  v.title,
  s.id,
  '2024-2025',
  'HK1',
  'Đề cương',
  v.file_url,
  'gdrive',
  (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1),
  'approved',
  v.dl
FROM (VALUES
  ('[Google Drive] Tổng hợp tài liệu & ôn thi Triết học Mác - Lênin', 'Triết học Mác', 'https://drive.google.com/drive/folders/1jEWbL8MXGZAjRMVi73XYferrE1-Tg7Y9?usp=sharing', 120),
  ('[Google Drive] Tổng hợp tài liệu & ôn thi Kinh tế chính trị Mác - Lênin', 'Kinh tế chính trị', 'https://drive.google.com/drive/folders/1hlnc7CQoy-sg7WKHq6jWGDHF-6_qQarW?usp=sharing', 95),
  ('[Google Drive] Tổng hợp tài liệu & ôn thi Chủ nghĩa xã hội khoa học', 'Chủ nghĩa xã hội khoa học', 'https://drive.google.com/drive/folders/1O_gvWdgPsnJS1FXCGsp2JaSUuGxMfvKa?usp=sharing', 88),
  ('[Google Drive] Tổng hợp tài liệu & ôn thi Tư tưởng Hồ Chí Minh', 'Tư tưởng Hồ Chí Minh', 'https://drive.google.com/drive/folders/1sEEhw-nrPKHjJvENOd3dUOmiX7iPt5eM?usp=sharing', 104),
  ('[Google Drive] Tổng hợp tài liệu & ôn thi Lịch sử Đảng Cộng sản Việt Nam', 'Lịch sử Đảng', 'https://drive.google.com/drive/folders/1sjSpgUuvNnWeLHWzOL4ThE_L4m0-l8u_?usp=sharing', 91)
) AS v(title, subj_kw, file_url, dl)
JOIN LATERAL (
  SELECT id FROM public.subjects
  WHERE name ILIKE '%' || v.subj_kw || '%'
  ORDER BY length(name) ASC
  LIMIT 1
) s ON TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM public.exams e WHERE e.file_url = v.file_url
);
