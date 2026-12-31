-- =====================================================================
-- PTIT EXAM HUB - NẠP 28 ĐỀ THI & NGÂN HÀNG PDF THẬT (XEM TRỰC TIẾP)
-- Nguồn công khai: khoivux/DocsPTIT, nvbangg/PTIT-Docs, 0xl4p/Giao-Trinh-PTIT
-- Chạy sau supabase/seed_full_ptit.sql (an toàn khi chạy lại nhiều lần)
-- =====================================================================

-- Xóa 2 link Studocu cũ trong bảng exams (vì Studocu chặn iframe; vẫn giữ ở trang /sources)
DELETE FROM public.exams
WHERE id IN (
  '33333333-3333-4333-8333-333333333314'::uuid,
  '33333333-3333-4333-8333-333333333315'::uuid
);

-- Nạp đề thi PDF thật xem trực tiếp qua /api/pdf-proxy
INSERT INTO public.exams (
  id, title, subject_id, academic_year, semester, exam_type,
  file_url, storage_provider, answer_file_url, uploaded_by, approval_status, download_count
)
SELECT
  v.id::uuid,
  v.title,
  s.id,
  v.academic_year,
  v.semester,
  v.exam_type,
  v.file_url,
  'github',
  v.answer_file_url,
  u.id,
  'approved',
  v.download_count
FROM (VALUES
  -- Toán rời rạc 1 & 2
  ('44444444-4444-4444-8444-444444440101', 'Đề thi Cuối kỳ Toán rời rạc 1 - Đề 01 (HK1 2022-2023)', 'INT1358', '2022-2023', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/%C4%90%E1%BB%81/TRR1_HKI_2022_2023_De1.pdf', NULL, 245),
  ('44444444-4444-4444-8444-444444440102', 'Đề thi Cuối kỳ Toán rời rạc 1 - Đề 02 (HK1 2022-2023)', 'INT1358', '2022-2023', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/%C4%90%E1%BB%81/TRR1_HKI_2022_2023_De2.pdf', NULL, 198),
  ('44444444-4444-4444-8444-444444440103', 'Đề thi Cuối kỳ Toán rời rạc 2 - Đề 01 (2021-2022)', 'INT1359', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%202/TRR2_2021_2022/DeThiTRR2_De1_rev.pdf', NULL, 212),
  ('44444444-4444-4444-8444-444444440104', 'Đề thi Cuối kỳ Toán rời rạc 2 - Đề 02 (2021-2022)', 'INT1359', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%202/TRR2_2021_2022/DeThiTRR2_De2_rev.pdf', NULL, 174),

  -- Giải tích 1, Giải tích 2 & Đại số
  ('44444444-4444-4444-8444-444444440105', 'Đề mẫu minh họa thi kết thúc học phần Giải tích 1 (Có đáp án)', 'BAS1203', '2023-2024', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%201/BT/%C4%90%E1%BB%81%20m%E1%BA%ABu%20v%C3%A0%20%C4%91%C3%A1p%20%C3%A1n-%C4%90%E1%BB%81%20minh%20h%E1%BB%8Da%20thi%20k%E1%BA%BFt%20th%C3%BAc%20h%E1%BB%8Dc%20ph%E1%BA%A7n%20m%C3%B4n%20gi%E1%BA%A3i%20t%C3%ADch%201.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%201/BT/%C4%90%E1%BB%81%20m%E1%BA%ABu%20v%C3%A0%20%C4%91%C3%A1p%20%C3%A1n-%C4%90%E1%BB%81%20minh%20h%E1%BB%8Da%20thi%20k%E1%BA%BFt%20th%C3%BAc%20h%E1%BB%8Dc%20ph%E1%BA%A7n%20m%C3%B4n%20gi%E1%BA%A3i%20t%C3%ADch%201.pdf', 530),
  ('44444444-4444-4444-8444-444444440106', 'Đề mẫu & Đáp án Giải tích 2 (2024)', 'BAS1204', '2023-2024', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%202/BT/%C4%90%E1%BB%81%20m%E1%BA%ABu%20v%C3%A0%20%C4%91%C3%A1p%20%C3%A1n%20gi%E1%BA%A3i%20t%C3%ADch%202-2024.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%202/BT/%C4%90%E1%BB%81%20m%E1%BA%ABu%20v%C3%A0%20%C4%91%C3%A1p%20%C3%A1n%20gi%E1%BA%A3i%20t%C3%ADch%202-2024.pdf', 420),
  ('44444444-4444-4444-8444-444444440107', 'Đề 1 KTTN Giữa kỳ Giải tích 2 - D23 (Có đáp án)', 'BAS1204', '2023-2024', 'HK2', 'Giữa kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%202/BT/S%E1%BB%ACA%20L%E1%BA%A0I%20C%C3%82U%209-%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%80%201-%20KTTN%20gi%E1%BB%AFa%20k%C3%AC-D23.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%202/BT/S%E1%BB%ACA%20L%E1%BA%A0I%20C%C3%82U%209-%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%80%201-%20KTTN%20gi%E1%BB%AFa%20k%C3%AC-D23.pdf', 315),
  ('44444444-4444-4444-8444-444444440108', 'Ngân hàng câu hỏi ôn tập Đại số tuyến tính', 'BAS1201', '2023-2024', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%201/%C4%90%E1%BA%A1i%20s%E1%BB%91/Cau%20hoi%20DAI%20SO.pdf', NULL, 289),

  -- Cơ sở dữ liệu (INT1313)
  ('44444444-4444-4444-8444-444444440109', 'Ngân hàng 250 câu trắc nghiệm Cơ sở dữ liệu (CSDL)', 'INT1313', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/C%C6%A1%20s%E1%BB%9F%20d%E1%BB%AF%20li%E1%BB%87u/CSDL%20Tr%E1%BA%AFc%20nghi%E1%BB%87m%20250%20c%C3%A2u.pdf', NULL, 610),
  ('44444444-4444-4444-8444-444444440110', 'Ngân hàng câu hỏi tự luận Cơ sở dữ liệu PTIT', 'INT1313', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/C%C6%A1%20s%E1%BB%9F%20d%E1%BB%AF%20li%E1%BB%87u/Ng%C3%A2n%20h%C3%A0ng%20t%E1%BB%B1%20lu%E1%BA%ADn.pdf', NULL, 445),
  ('44444444-4444-4444-8444-444444440111', 'Ngân hàng đề thi Cơ sở dữ liệu PTIT (Tổng hợp)', 'INT1313', '2023-2024', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/CSDL/docs/ngan-hang-co-so-du-lieu-ptit.pdf', NULL, 512),

  -- Hệ điều hành (INT1319)
  ('44444444-4444-4444-8444-444444440112', 'Ngân hàng câu hỏi & Đáp án Hệ điều hành PTIT', 'INT1319', '2023-2024', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/BT/NganHangCauHoi_DapAn_HeDieuHanh.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/BT/NganHangCauHoi_DapAn_HeDieuHanh.pdf', 498),
  ('44444444-4444-4444-8444-444444440113', 'Đáp án Đề thi Cuối kỳ Hệ điều hành - Đề 01 (2023)', 'INT1319', '2023-2024', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%201%20-%20H%C4%90H.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%201%20-%20H%C4%90H.pdf', 376),
  ('44444444-4444-4444-8444-444444440114', 'Đáp án Đề thi Cuối kỳ Hệ điều hành - Đề 02 (2023)', 'INT1319', '2023-2024', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%202%20-%20H%C4%90H.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%202%20-%20H%C4%90H.pdf', 310),

  -- Kiến trúc máy tính (INT1314) & CTDL&GT (INT1306) & OOP (INT1332)
  ('44444444-4444-4444-8444-444444440115', 'Ngân hàng đề thi Kiến trúc máy tính (KTMT)', 'INT1314', '2023-2024', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/KienTrucMayTinh/docs/ng%C3%A2n%20h%C3%A0ng%20KTMT.pdf', NULL, 402),
  ('44444444-4444-4444-8444-444444440116', 'Câu hỏi lý thuyết Kiến trúc máy tính 2023', 'INT1314', '2022-2023', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/Ki%E1%BA%BFn%20tr%C3%BAc%20m%C3%A1y%20t%C3%ADnh/C%C3%A2u%20h%E1%BB%8Fi%20l%C3%BD%20thuy%E1%BA%BFt%202023%20(kh%C3%B4ng%20%C4%91%C3%A1p%20%C3%A1n).pdf', NULL, 267),
  ('44444444-4444-4444-8444-444444440117', 'Bài giảng chuẩn PTIT: Cấu trúc dữ liệu và giải thuật', 'INT1306', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/BG%20C%E1%BA%A5u%20tr%C3%BAc%20d%E1%BB%AF%20li%E1%BB%87u%20v%C3%A0%20gi%E1%BA%A3i%20thu%E1%BA%ADt%20-%202016.pdf', NULL, 540),
  ('44444444-4444-4444-8444-444444440118', 'Bài giảng chuẩn PTIT: Lập trình hướng đối tượng (OOP)', 'INT1332', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/B%C3%A0i%20gi%E1%BA%A3ng%20L%E1%BA%ADp%20tr%C3%ACnh%20h%C6%B0%E1%BB%9Bng%20%C4%91%E1%BB%91i%20t%C6%B0%E1%BB%A3ng.pdf', NULL, 470),

  -- An toàn thông tin (SEC1301) & ĐTVT / KTS / Xử lý tín hiệu / LTTT
  ('44444444-4444-4444-8444-444444440119', 'Đề cương ôn tập An toàn và bảo mật HTTT', 'SEC1301', '2023-2024', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/An%20to%C3%A0n%20v%C3%A0%20b%E1%BA%A3o%20m%E1%BA%ADt%20h%E1%BB%87%20th%E1%BB%91ng%20th%C3%B4ng%20tin/%C4%90%E1%BB%81%20C%C6%B0%C6%A1ng%20An%20toan%20va%20bao%20mat%20HTTT%202021.pdf', NULL, 388),
  ('44444444-4444-4444-8444-444444440120', 'Giáo trình An toàn ứng dụng Web và Cơ sở dữ liệu', 'SEC1301', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/An%20to%C3%A0n%20%E1%BB%A9ng%20d%E1%BB%A5ng%20web%20v%C3%A0%20c%C6%A1%20s%E1%BB%9F%20d%E1%BB%AF%20li%E1%BB%87u%20-%202017.pdf', NULL, 290),
  ('44444444-4444-4444-8444-444444440121', 'Ngân hàng câu hỏi Kỹ thuật điện tử số (KTS)', 'ELE1319', '2022-2023', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/K%C4%A9%20thu%E1%BA%ADt%20s%E1%BB%91/Ngan%20hang%20cau%20hoi%20KTS_CNTT_2016.pdf', NULL, 234),
  ('44444444-4444-4444-8444-444444440122', 'Ngân hàng câu hỏi Xử lý tín hiệu số', 'ELE1330', '2023-2024', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/X%E1%BB%AD%20l%C3%BD%20t%C3%ADn%20hi%E1%BB%87u%20s%E1%BB%91/Ng%C3%A2n%20h%C3%A0ng.pdf', NULL, 215),
  ('44444444-4444-4444-8444-444444440123', 'Ngân hàng câu hỏi Lý thuyết thông tin (LTTT)', 'TEL1342', '2023-2024', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/Ng%C3%A2n%20h%C3%A0ng%20LTTT.pdf', NULL, 260),
  ('44444444-4444-4444-8444-444444440124', 'Chữa đề thi 1 & 2 Lý thuyết thông tin - D22', 'TEL1342', '2023-2024', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/B%C3%A0i%20gi%E1%BA%A3ng/Bu%E1%BB%95i%208.%20Ch%E1%BB%AFa%20%C4%91%E1%BB%81%201%20%2B%202%20D22.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/B%C3%A0i%20gi%E1%BA%A3ng/Bu%E1%BB%95i%208.%20Ch%E1%BB%AFa%20%C4%91%E1%BB%81%201%20%2B%202%20D22.pdf', 304),

  -- Lý luận chính trị & Pháp luật (BAS)
  ('44444444-4444-4444-8444-444444440125', 'Ngân hàng câu hỏi Kinh tế chính trị Mác - Lênin', 'BAS1151', '2023-2024', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%201/Kinh%20t%E1%BA%BF%20ch%C3%ADnh%20tr%E1%BB%8B/Ng%C3%A2n-h%C3%A0ng-KTCT.pdf', NULL, 480),
  ('44444444-4444-4444-8444-444444440126', 'Trắc nghiệm ngân hàng PTIT - Chủ nghĩa xã hội khoa học', 'BAS1152', '2023-2024', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/Ch%E1%BB%A7%20ngh%C4%A9a%20x%C3%A3%20h%E1%BB%99i%20khoa%20h%E1%BB%8Dc/Tr%E1%BA%AFc%20nghi%E1%BB%87m%20ng%C3%A2n%20h%C3%A0ng%20ptit%20m%C3%B4n%20CNXH-KH.pdf', NULL, 515),
  ('44444444-4444-4444-8444-444444440127', '700 câu trắc nghiệm Lịch sử Đảng Cộng sản Việt Nam', 'BAS1153', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/L%E1%BB%8Bch%20s%E1%BB%AD%20%C4%90%E1%BA%A3ng/700%20c%C3%A2u%20tr%E1%BA%AFc%20nghi%E1%BB%87m%20LS%C4%90.pdf', NULL, 690),
  ('44444444-4444-4444-8444-444444440128', '427 câu trắc nghiệm Tư tưởng Hồ Chí Minh', 'BAS1154', '2023-2024', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/T%C6%B0%20t%C6%B0%E1%BB%9Fng%20H%E1%BB%93%20Ch%C3%AD%20Minh/427%20C%C3%82U%20TR%E1%BA%AEC%20NGHI%E1%BB%86M%20T%C6%B0%20t%C6%B0%E1%BB%9Fng%20HCM.pdf', NULL, 560),
  ('44444444-4444-4444-8444-444444440129', '326 câu hỏi trắc nghiệm Pháp luật đại cương (PLĐC)', 'BAS1106', '2023-2024', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/Ph%C3%A1p%20lu%E1%BA%ADt%20%C4%91%E1%BA%A1i%20c%C6%B0%C6%A1ng/326%20c%C3%A2u%20h%E1%BB%8Fi%20tr%E1%BA%AFc%20nghi%E1%BB%87m%20PL%C4%90C%20.pdf', NULL, 605),
  ('44444444-4444-4444-8444-444444440130', 'Bài giảng ôn tập Triết học Mác - Lênin', 'BAS1150', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%201/B%C3%A0i%20gi%E1%BA%A3ng%20Tri%E1%BA%BFt.pdf', NULL, 420),

  -- Kinh tế, Marketing, TMĐT, Kế toán, Logistics
  ('44444444-4444-4444-8444-444444440131', 'Bài giảng chuẩn PTIT: Logistics căn bản', 'LOG1301', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/B%C3%A0i%20gi%E1%BA%A3ng%20Logistics%20c%C4%83n%20b%E1%BA%A3n%20-%202019.pdf', NULL, 185),
  ('44444444-4444-4444-8444-444444440132', 'Bài giảng chuẩn PTIT: Pháp luật thương mại điện tử', 'ECO1305', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/B%C3%A0i%20gi%E1%BA%A3ng%20Ph%C3%A1p%20lu%E1%BA%ADt%20th%C6%B0%C6%A1ng%20m%E1%BA%A1i%20%C4%91i%E1%BB%87n%20t%E1%BB%AD%20-%202018.pdf', NULL, 162),
  ('44444444-4444-4444-8444-444444440133', 'Bài giảng chuẩn PTIT: Kế toán quản trị', 'BSA1221', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/B%C3%A0i%20gi%E1%BA%A3ng%20K%E1%BA%BF%20to%C3%A1n%20qu%E1%BA%A3n%20tr%E1%BB%8B%20-%202019.pdf', NULL, 204),
  ('44444444-4444-4444-8444-444444440134', 'Bài giảng chuẩn PTIT: Marketing qua phương tiện MXH', 'MKT1301', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/B%C3%A0i%20gi%E1%BA%A3ng%20Marketing%20qua%20ph%C6%B0%C6%A1ng%20ti%E1%BB%87n%20truy%E1%BB%81n%20th%C3%B4ng%20x%C3%A3%20h%E1%BB%99i%20-%202018.pdf', NULL, 238)
) AS v(id, title, subject_code, academic_year, semester, exam_type, file_url, answer_file_url, download_count)
JOIN public.subjects s ON s.subject_code = v.subject_code
JOIN public.users u ON u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;
