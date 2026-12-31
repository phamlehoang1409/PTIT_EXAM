-- =====================================================================
-- PTIT EXAM HUB - BỔ SUNG 24 ĐỀ THI THẬT (GIỮA KỲ, CUỐI KỲ, CÓ ĐÁP ÁN)
-- Chạy an toàn nhiều lần trong Supabase SQL Editor (ON CONFLICT DO NOTHING)
-- =====================================================================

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
  -- GIỮA KỲ THẬT (Nhiều môn khác nhau)
  ('55555555-5555-4555-8555-555555550001', 'Đề thi Giữa kỳ Internet vạn vật (IoT) - Thầy Vịnh LV', 'IOT1301', '2024-2025', 'HK1', 'Giữa kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%204%20k%C3%AC%201/IOT/%C4%90%E1%BB%81%20gi%E1%BB%AFa%20k%C3%AC%20-%20Th%E1%BA%A7y%20V%E1%BB%8Bnh%20LV.pdf', NULL, 215),
  ('55555555-5555-4555-8555-555555550002', 'Trắc nghiệm & Đề ôn tập Giữa kỳ Mạng máy tính', 'INT1336', '2024-2025', 'HK1', 'Giữa kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/M%E1%BA%A1ng%20m%C3%A1y%20t%C3%ADnh/BT/Tr%E1%BA%AFc%20nghi%E1%BB%87m%20gi%E1%BB%AFa%20k%C3%AC.pdf', NULL, 388),
  ('55555555-5555-4555-8555-555555550003', 'Đề chữa kiểm tra Giữa kỳ Azota - Lý thuyết thông tin', 'TEL1342', '2024-2025', 'HK2', 'Giữa kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/Gi%E1%BB%AFa%20k%C3%AC/Ch%E1%BB%AFa%20gi%E1%BB%AFa%20k%C3%AC%20Azota%20LTTT.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/Gi%E1%BB%AFa%20k%C3%AC/Ch%E1%BB%AFa%20gi%E1%BB%AFa%20k%C3%AC%20Azota%20LTTT.pdf', 294),
  ('55555555-5555-4555-8555-555555550004', 'Đề 2 KTTN Giữa kỳ Giải tích 2 - D23 (Đề + Đáp án tách riêng)', 'BAS1204', '2023-2024', 'HK2', 'Giữa kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%202/BT/%C4%90%E1%BB%80%202-%20KTTN%20gi%E1%BB%AFa%20k%C3%AC-D23%20(%C4%91%C3%A3%20l%C3%A0m)%20(25%20c%C3%A2u-45%20ph%C3%BAt-t%E1%BB%B7%20l%E1%BB%87%207-13-5).pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/Gi%E1%BA%A3i%20t%C3%ADch%202/BT/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%80%202-%20KTTN%20gi%E1%BB%AFa%20k%C3%AC-D23%20(25%20c%C3%A2u-45%20ph%C3%BAt-t%E1%BB%B7%20l%E1%BB%87%207-13-5).pdf', 342),

  -- CUỐI KỲ LÝ THUYẾT THÔNG TIN (CÓ ĐÁP ÁN TÁCH RIÊNG)
  ('55555555-5555-4555-8555-555555550005', 'Đề thi Cuối kỳ Lý thuyết thông tin D22 - Đề 01 (Có giải riêng)', 'TEL1342', '2023-2024', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/D22%20%C4%91%E1%BB%81%201.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/Gi%E1%BA%A3i/D22%20%C4%91%E1%BB%81%201%20-%20Gi%E1%BA%A3i.pdf', 310),
  ('55555555-5555-4555-8555-555555550006', 'Đề thi Cuối kỳ Lý thuyết thông tin D22 - Đề 02 (Có giải riêng)', 'TEL1342', '2023-2024', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/D22%20%C4%91%E1%BB%81%202.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/Gi%E1%BA%A3i/D22%20%C4%91%E1%BB%81%202%20-%20Gi%E1%BA%A3i.pdf', 298),
  ('55555555-5555-4555-8555-555555550007', 'Đề thi Cuối kỳ Lý thuyết thông tin D18 - Đề 03 (Có chữa)', 'TEL1342', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/D18%20%C4%91%E1%BB%81%203.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/Gi%E1%BA%A3i/Bu%E1%BB%95i%209.%20Ch%E1%BB%AFa%20%C4%91%E1%BB%81%203%20%2B%204%20D18.pdf', 240),
  ('55555555-5555-4555-8555-555555550008', 'Đề thi Cuối kỳ Lý thuyết thông tin D18 - Đề 04 (Có chữa)', 'TEL1342', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/D18%20%C4%91%E1%BB%81%204.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/L%C3%BD%20thuy%E1%BA%BFt%20th%C3%B4ng%20tin/docs/%C4%90%E1%BB%81/%C4%90%E1%BB%81%20thi%20c%C3%A1c%20n%C4%83m/Gi%E1%BA%A3i/Bu%E1%BB%95i%209.%20Ch%E1%BB%AFa%20%C4%91%E1%BB%81%203%20%2B%204%20D18.pdf', 210),

  -- CUỐI KỲ KIẾN TRÚC MÁY TÍNH (D21 - 4 ĐỀ)
  ('55555555-5555-4555-8555-555555550009', 'Đề thi Cuối kỳ Kiến trúc máy tính D21 - Đề 01', 'INT1314', '2022-2023', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/KienTrucMayTinh/exams/%C4%90%E1%BB%81%20D21/%C4%90e%CC%82%CC%80%201_KTMT.pdf', NULL, 330),
  ('55555555-5555-4555-8555-555555550010', 'Đề thi Cuối kỳ Kiến trúc máy tính D21 - Đề 02', 'INT1314', '2022-2023', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/KienTrucMayTinh/exams/%C4%90%E1%BB%81%20D21/%C4%90e%CC%82%CC%80%202_KTMT.pdf', NULL, 285),
  ('55555555-5555-4555-8555-555555550011', 'Đề thi Cuối kỳ Kiến trúc máy tính D21 - Đề 03', 'INT1314', '2022-2023', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/KienTrucMayTinh/exams/%C4%90%E1%BB%81%20D21/%C4%90e%CC%82%CC%80%203_KTMT.pdf', NULL, 260),
  ('55555555-5555-4555-8555-555555550012', 'Đề thi Cuối kỳ Kiến trúc máy tính D21 - Đề 04', 'INT1314', '2022-2023', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/KienTrucMayTinh/exams/%C4%90%E1%BB%81%20D21/%C4%90e%CC%82%CC%80%204_KTMT.pdf', NULL, 248),

  -- CUỐI KỲ HỆ ĐIỀU HÀNH (ĐỀ 3 & 4 CÓ ĐÁP ÁN)
  ('55555555-5555-4555-8555-555555550013', 'Đáp án Đề thi Cuối kỳ Hệ điều hành - Đề 03 (2023)', 'INT1319', '2023-2024', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%203%20-%20H%C4%90H.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%203%20-%20H%C4%90H.pdf', 320),
  ('55555555-5555-4555-8555-555555550014', 'Đáp án Đề thi Cuối kỳ Hệ điều hành - Đề 04 (2023)', 'INT1319', '2023-2024', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%204%20-%20H%C4%90H.pdf',
   'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/main/H%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh/exams/%C4%90%C3%A1p%20%C3%A1n%20%C4%91%E1%BB%81%20thi%20H%C4%90H%202023/%C4%90%C3%A1p%20%C3%A1n%20%C4%90%E1%BB%81%204%20-%20H%C4%90H.pdf', 305),

  -- CUỐI KỲ TOÁN RỜI RẠC 1 (ĐỀ 3, 4, 5, 6)
  ('55555555-5555-4555-8555-555555550015', 'Đề thi Cuối kỳ Toán rời rạc 1 - Đề 03 (HK1 2022-2023)', 'INT1358', '2022-2023', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/%C4%90%E1%BB%81/TRR1_HKI_2022_2023_De3.pdf', NULL, 205),
  ('55555555-5555-4555-8555-555555550016', 'Đề thi Cuối kỳ Toán rời rạc 1 - Đề 04 (HK1 2022-2023)', 'INT1358', '2022-2023', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/%C4%90%E1%BB%81/TRR1_HKI_2022_2023_De4.pdf', NULL, 190),
  ('55555555-5555-4555-8555-555555550017', 'Đề thi Cuối kỳ Toán rời rạc 1 - Đề 05 (HK1 2022-2023)', 'INT1358', '2022-2023', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/%C4%90%E1%BB%81/TRR1_HKI_2022_2023_De5.pdf', NULL, 178),
  ('55555555-5555-4555-8555-555555550018', 'Đề thi Cuối kỳ Toán rời rạc 1 - Đề 06 (HK1 2022-2023)', 'INT1358', '2022-2023', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/%C4%90%E1%BB%81/TRR1_HKI_2022_2023_De6.pdf', NULL, 169),

  -- CUỐI KỲ TOÁN RỜI RẠC 2 (ĐỀ 3, 4, 5, 6)
  ('55555555-5555-4555-8555-555555550019', 'Đề thi Cuối kỳ Toán rời rạc 2 - Đề 03 (2021-2022)', 'INT1359', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%202/TRR2_2021_2022/DeThiTRR2_De3_rev.pdf', NULL, 182),
  ('55555555-5555-4555-8555-555555550020', 'Đề thi Cuối kỳ Toán rời rạc 2 - Đề 04 (2021-2022)', 'INT1359', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%202/TRR2_2021_2022/DeThiTRR2_De4_rev.pdf', NULL, 165),
  ('55555555-5555-4555-8555-555555550021', 'Đề thi Cuối kỳ Toán rời rạc 2 - Đề 05 (2021-2022)', 'INT1359', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%202/TRR2_2021_2022/DeThiTRR2_De5_rev.pdf', NULL, 152),
  ('55555555-5555-4555-8555-555555550022', 'Đề thi Cuối kỳ Toán rời rạc 2 - Đề 06 (2021-2022)', 'INT1359', '2021-2022', 'HK2', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%202/To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%202/TRR2_2021_2022/DeThiTRR2_De6_rev.pdf', NULL, 149),

  -- ĐỀ ÔN TẬP CNXHKH (ĐỀ 1 & ĐỀ 2)
  ('55555555-5555-4555-8555-555555550023', 'Bộ đề luyện tập Chủ nghĩa xã hội khoa học - Đề 01', 'BAS1152', '2024-2025', 'HK1', 'Giữa kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/Ch%E1%BB%A7%20ngh%C4%A9a%20x%C3%A3%20h%E1%BB%99i%20khoa%20h%E1%BB%8Dc/B%C3%A0i%20t%E1%BA%ADp%20t%E1%BB%95ng%20h%E1%BB%A3p/%C4%90%E1%BB%81%201.pdf', NULL, 230),
  ('55555555-5555-4555-8555-555555550024', 'Bộ đề luyện tập Chủ nghĩa xã hội khoa học - Đề 02', 'BAS1152', '2024-2025', 'HK1', 'Giữa kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%202%20k%C3%AC%201/Ch%E1%BB%A7%20ngh%C4%A9a%20x%C3%A3%20h%E1%BB%99i%20khoa%20h%E1%BB%8Dc/B%C3%A0i%20t%E1%BA%ADp%20t%E1%BB%95ng%20h%E1%BB%A3p/%C4%90%E1%BB%81%202.pdf', NULL, 214)
) AS v(id, title, subject_code, academic_year, semester, exam_type, file_url, answer_file_url, download_count)
JOIN public.subjects s ON s.subject_code = v.subject_code
JOIN public.users u ON u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;
