-- =====================================================================
-- PTIT EXAM HUB - FULL DANH MỤC NGÀNH ĐÀO TẠO & MÔN HỌC PTIT (BVH/BVS)
-- Chạy an toàn nhiều lần trong Supabase SQL Editor (ON CONFLICT DO NOTHING)
-- =====================================================================

-- 1. Toàn bộ các Khoa / Ngành đào tạo chính quy PTIT
INSERT INTO public.faculties (id, name, code) VALUES
  ('11111111-1111-4111-8111-111111111101', 'Công nghệ Thông tin', 'CNTT'),
  ('11111111-1111-4111-8111-111111111102', 'An toàn Thông tin', 'ATTT'),
  ('11111111-1111-4111-8111-111111111103', 'Kỹ thuật Điện tử Viễn thông', 'DTVT'),
  ('11111111-1111-4111-8111-111111111104', 'Quản trị Kinh doanh', 'QTKD'),
  ('11111111-1111-4111-8111-111111111105', 'Khoa học Cơ bản', 'CB'),
  ('11111111-1111-4111-8111-111111111106', 'Khoa học Máy tính', 'KHMT'),
  ('11111111-1111-4111-8111-111111111107', 'Trí tuệ Nhân tạo (AI)', 'AI'),
  ('11111111-1111-4111-8111-111111111108', 'Mạng máy tính & Truyền thông dữ liệu', 'MMT'),
  ('11111111-1111-4111-8111-111111111109', 'Công nghệ Kỹ thuật Điện, Điện tử', 'KTD'),
  ('11111111-1111-4111-8111-111111111110', 'Công nghệ Vi mạch Bán dẫn', 'VMBD'),
  ('11111111-1111-4111-8111-111111111111', 'Kỹ thuật Điều khiển & Tự động hóa', 'TDH'),
  ('11111111-1111-4111-8111-111111111112', 'Công nghệ Internet vạn vật (IoT)', 'IOT'),
  ('11111111-1111-4111-8111-111111111113', 'Công nghệ Đa phương tiện', 'CNDPT'),
  ('11111111-1111-4111-8111-111111111114', 'Truyền thông Đa phương tiện', 'TTDPT'),
  ('11111111-1111-4111-8111-111111111115', 'Báo chí', 'BC'),
  ('11111111-1111-4111-8111-111111111116', 'Thiết kế đồ họa / Game', 'TKDH'),
  ('11111111-1111-4111-8111-111111111117', 'Marketing', 'MKT'),
  ('11111111-1111-4111-8111-111111111118', 'Thương mại Điện tử', 'TMDT'),
  ('11111111-1111-4111-8111-111111111119', 'Kế toán', 'KT'),
  ('11111111-1111-4111-8111-111111111120', 'Công nghệ Tài chính (Fintech)', 'FINTECH'),
  ('11111111-1111-4111-8111-111111111121', 'Logistics & Quản lý chuỗi cung ứng', 'LOG'),
  ('11111111-1111-4111-8111-111111111122', 'Quan hệ Công chúng', 'QHCC'),
  ('11111111-1111-4111-8111-111111111123', 'Hệ thống Thông tin', 'HTTT')
ON CONFLICT (code) DO NOTHING;

-- 2. Mở rộng danh mục môn học PTIT cho tất cả các nhóm ngành
INSERT INTO public.subjects (id, subject_code, name, faculty_id, credits) VALUES
  -- CNTT / KHMT / AI / HTTT
  ('22222222-2222-4222-8222-222222222201', 'INT1340', 'Nhập môn Công nghệ phần mềm', (SELECT id FROM public.faculties WHERE code='CNTT'), 3),
  ('22222222-2222-4222-8222-222222222202', 'INT1306', 'Cấu trúc dữ liệu và giải thuật', (SELECT id FROM public.faculties WHERE code='CNTT'), 3),
  ('22222222-2222-4222-8222-222222222203', 'INT1313', 'Cơ sở dữ liệu', (SELECT id FROM public.faculties WHERE code='CNTT'), 3),
  ('22222222-2222-4222-8222-222222222204', 'INT1332', 'Lập trình hướng đối tượng', (SELECT id FROM public.faculties WHERE code='CNTT'), 3),
  ('22222222-2222-4222-8222-222222222205', 'INT1434', 'Lập trình Web', (SELECT id FROM public.faculties WHERE code='CNTT'), 3),
  ('22222222-2222-4222-8222-222222222211', 'INT1155', 'Tin học cơ sở 2 (Ngôn ngữ C)', (SELECT id FROM public.faculties WHERE code='CNTT'), 3),
  ('22222222-2222-4222-8222-222222222212', 'INT1314', 'Kiến trúc máy tính', (SELECT id FROM public.faculties WHERE code='KHMT'), 3),
  ('22222222-2222-4222-8222-222222222213', 'INT1319', 'Hệ điều hành', (SELECT id FROM public.faculties WHERE code='KHMT'), 3),
  ('22222222-2222-4222-8222-222222222214', 'INT1341', 'Nhập môn Trí tuệ nhân tạo', (SELECT id FROM public.faculties WHERE code='AI'), 3),
  ('22222222-2222-4222-8222-222222222215', 'INT1358', 'Toán rời rạc 1', (SELECT id FROM public.faculties WHERE code='KHMT'), 3),
  ('22222222-2222-4222-8222-222222222216', 'INT1359', 'Toán rời rạc 2', (SELECT id FROM public.faculties WHERE code='KHMT'), 3),
  ('22222222-2222-4222-8222-222222222217', 'INT1342', 'Phân tích và thiết kế HTTT', (SELECT id FROM public.faculties WHERE code='HTTT'), 3),
  ('22222222-2222-4222-8222-222222222218', 'INT1408', 'Lập trình Python', (SELECT id FROM public.faculties WHERE code='AI'), 3),

  -- ATTT / MMT
  ('22222222-2222-4222-8222-222222222206', 'INT1336', 'Mạng máy tính', (SELECT id FROM public.faculties WHERE code='MMT'), 3),
  ('22222222-2222-4222-8222-222222222207', 'SEC1301', 'Cơ sở an toàn thông tin', (SELECT id FROM public.faculties WHERE code='ATTT'), 3),
  ('22222222-2222-4222-8222-222222222219', 'SEC1302', 'Mật mã học cơ sở', (SELECT id FROM public.faculties WHERE code='ATTT'), 3),
  ('22222222-2222-4222-8222-222222222220', 'SEC1405', 'Kiểm thử xâm nhập hệ thống', (SELECT id FROM public.faculties WHERE code='ATTT'), 3),

  -- ĐTVT / KTĐ / Bán dẫn / Tự động hóa / IoT
  ('22222222-2222-4222-8222-222222222208', 'ELE1309', 'Lý thuyết mạch', (SELECT id FROM public.faculties WHERE code='DTVT'), 3),
  ('22222222-2222-4222-8222-222222222221', 'ELE1319', 'Kỹ thuật điện tử số', (SELECT id FROM public.faculties WHERE code='KTD'), 3),
  ('22222222-2222-4222-8222-222222222222', 'ELE1330', 'Xử lý tín hiệu số', (SELECT id FROM public.faculties WHERE code='DTVT'), 3),
  ('22222222-2222-4222-8222-222222222223', 'TEL1342', 'Lý thuyết thông tin', (SELECT id FROM public.faculties WHERE code='DTVT'), 3),
  ('22222222-2222-4222-8222-222222222224', 'ELE1410', 'Thiết kế vi mạch VLSI', (SELECT id FROM public.faculties WHERE code='VMBD'), 3),
  ('22222222-2222-4222-8222-222222222225', 'ELE1425', 'Lý thuyết điều khiển tự động', (SELECT id FROM public.faculties WHERE code='TDH'), 3),
  ('22222222-2222-4222-8222-222222222226', 'IOT1301', 'Nhập môn Internet vạn vật (IoT)', (SELECT id FROM public.faculties WHERE code='IOT'), 3),

  -- Đa phương tiện / Báo chí / Thiết kế đồ họa
  ('22222222-2222-4222-8222-222222222227', 'MUL1312', 'Xử lý ảnh', (SELECT id FROM public.faculties WHERE code='CNDPT'), 3),
  ('22222222-2222-4222-8222-222222222228', 'MUL1320', 'Kỹ thuật đồ họa máy tính', (SELECT id FROM public.faculties WHERE code='TKDH'), 3),
  ('22222222-2222-4222-8222-222222222229', 'MUL1315', 'Thiết kế tương tác đa phương tiện', (SELECT id FROM public.faculties WHERE code='TTDPT'), 3),
  ('22222222-2222-4222-8222-222222222230', 'JOU1301', 'Cơ sở lý luận báo chí', (SELECT id FROM public.faculties WHERE code='BC'), 3),

  -- Kinh tế / QTKD / Marketing / TMĐT / Kế toán / Fintech / Logistics / QHCC
  ('22222222-2222-4222-8222-222222222231', 'BSA1221', 'Nguyên lý kế toán', (SELECT id FROM public.faculties WHERE code='KT'), 3),
  ('22222222-2222-4222-8222-222222222232', 'BSA1301', 'Quản trị học', (SELECT id FROM public.faculties WHERE code='QTKD'), 3),
  ('22222222-2222-4222-8222-222222222233', 'MKT1301', 'Marketing căn bản', (SELECT id FROM public.faculties WHERE code='MKT'), 3),
  ('22222222-2222-4222-8222-222222222234', 'ECO1305', 'Thương mại điện tử căn bản', (SELECT id FROM public.faculties WHERE code='TMDT'), 3),
  ('22222222-2222-4222-8222-222222222235', 'FIN1301', 'Tài chính - Tiền tệ', (SELECT id FROM public.faculties WHERE code='FINTECH'), 3),
  ('22222222-2222-4222-8222-222222222236', 'LOG1301', 'Quản trị chuỗi cung ứng', (SELECT id FROM public.faculties WHERE code='LOG'), 3),
  ('22222222-2222-4222-8222-222222222237', 'PR1301', 'Đại cương Quan hệ công chúng', (SELECT id FROM public.faculties WHERE code='QHCC'), 3),

  -- Khoa học cơ bản
  ('22222222-2222-4222-8222-222222222209', 'BAS1150', 'Triết học Mác - Lênin', (SELECT id FROM public.faculties WHERE code='CB'), 3),
  ('22222222-2222-4222-8222-222222222210', 'BAS1203', 'Giải tích 1', (SELECT id FROM public.faculties WHERE code='CB'), 3),
  ('22222222-2222-4222-8222-222222222238', 'BAS1204', 'Giải tích 2', (SELECT id FROM public.faculties WHERE code='CB'), 3),
  ('22222222-2222-4222-8222-222222222239', 'BAS1201', 'Đại số', (SELECT id FROM public.faculties WHERE code='CB'), 3),
  ('22222222-2222-4222-8222-222222222240', 'BAS1224', 'Vật lý 1 và thí nghiệm', (SELECT id FROM public.faculties WHERE code='CB'), 4),
  ('22222222-2222-4222-8222-222222222241', 'BAS1226', 'Xác suất thống kê', (SELECT id FROM public.faculties WHERE code='CB'), 3),
  ('22222222-2222-4222-8222-222222222242', 'BAS1151', 'Kinh tế chính trị Mác - Lênin', (SELECT id FROM public.faculties WHERE code='CB'), 2),
  ('22222222-2222-4222-8222-222222222243', 'BAS1152', 'Chủ nghĩa xã hội khoa học', (SELECT id FROM public.faculties WHERE code='CB'), 2),
  ('22222222-2222-4222-8222-222222222244', 'BAS1153', 'Lịch sử Đảng Cộng sản Việt Nam', (SELECT id FROM public.faculties WHERE code='CB'), 2),
  ('22222222-2222-4222-8222-222222222245', 'BAS1154', 'Tư tưởng Hồ Chí Minh', (SELECT id FROM public.faculties WHERE code='CB'), 2),
  ('22222222-2222-4222-8222-222222222246', 'BAS1106', 'Pháp luật đại cương', (SELECT id FROM public.faculties WHERE code='CB'), 2)
ON CONFLICT (subject_code) DO NOTHING;

-- 3. Tích hợp các nguồn đề thi & tài liệu công khai đã xác minh vào bảng exams
INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333310'::uuid,
  '[GitHub] Tổng hợp Đề thi, Slide & Trắc nghiệm CNTT (khoivux/DocsPTIT)',
  (SELECT id FROM public.subjects WHERE subject_code='INT1306'),
  '2024-2025', 'HK1', 'Đề cương',
  'https://github.com/khoivux/DocsPTIT',
  'github', u.id, 'approved', 340
FROM public.users u WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333311'::uuid,
  '[GitHub] Kho Giáo trình PDF chính thức PTIT (0xl4p/Giao-Trinh-PTIT)',
  (SELECT id FROM public.subjects WHERE subject_code='INT1313'),
  '2024-2025', 'HK1', 'Đề cương',
  'https://github.com/0xl4p/Giao-Trinh-PTIT',
  'github', u.id, 'approved', 295
FROM public.users u WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333312'::uuid,
  '[GitHub] Lời giải CTDL&GT Code PTIT (Lazygarde)',
  (SELECT id FROM public.subjects WHERE subject_code='INT1306'),
  '2024-2025', 'HK2', 'Đề cương',
  'https://github.com/Lazygarde/Data_Structures_and_Algorithms_Code_PTIT',
  'github', u.id, 'approved', 418
FROM public.users u WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333313'::uuid,
  '[GitHub] Tổng hợp tài liệu & BTL PTIT (nvbangg/PTIT-Docs)',
  (SELECT id FROM public.subjects WHERE subject_code='INT1340'),
  '2024-2025', 'HK1', 'Đề cương',
  'https://github.com/nvbangg/PTIT-Docs',
  'github', u.id, 'approved', 184
FROM public.users u WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333314'::uuid,
  '[Studocu] Đề ôn tập Cuối kỳ & SRS INT1340',
  (SELECT id FROM public.subjects WHERE subject_code='INT1340'),
  '2024-2025', 'HK1', 'Cuối kỳ',
  'https://www.studocu.com/vn/course/hoc-vien-cong-nghe-buu-chinh-vien-thong/nhap-mon-cong-nghe-phan-mem/6231011',
  'gdrive', u.id, 'approved', 260
FROM public.users u WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, uploaded_by, approval_status, download_count
)
SELECT
  '33333333-3333-4333-8333-333333333315'::uuid,
  '[Studocu] Đề cương & Trắc nghiệm BAS1150 Triết học Mác - Lênin',
  (SELECT id FROM public.subjects WHERE subject_code='BAS1150'),
  '2024-2025', 'HK1', 'Đề cương',
  'https://www.studocu.com/vn/course/hoc-vien-cong-nghe-buu-chinh-vien-thong/triet-hoc-mac-lenin/4458312',
  'gdrive', u.id, 'approved', 512
FROM public.users u WHERE u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;
