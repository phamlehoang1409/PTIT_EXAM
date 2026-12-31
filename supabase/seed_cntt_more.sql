-- =====================================================================
-- PTIT EXAM HUB - BỔ SUNG 16 TÀI NGUYÊN & NGÂN HÀNG KHOA CNTT (PDF THẬT)
-- Nguồn công khai: khoivux/DocsPTIT & 0xl4p/Giao-Trinh-PTIT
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
  ('66666666-6666-4666-8666-666666660001', 'Ngân hàng câu hỏi Mạng máy tính (Có sẵn đáp án)', 'INT1336', '2024-2025', 'HK1', 'Cuối kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/M%E1%BA%A1ng%20m%C3%A1y%20t%C3%ADnh/Ng%C3%A2n%20h%C3%A0ng%20s%E1%BA%B5n%20%C4%91%C3%A1p%20%C3%A1n.pdf',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/M%E1%BA%A1ng%20m%C3%A1y%20t%C3%ADnh/Ng%C3%A2n%20h%C3%A0ng%20s%E1%BA%B5n%20%C4%91%C3%A1p%20%C3%A1n.pdf', 580),
  ('66666666-6666-4666-8666-666666660002', 'Giáo trình chuẩn PTIT: Mạng máy tính', 'INT1336', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/M%E1%BA%A1ng%20m%C3%A1y%20t%C3%ADnh/Gi%C3%A1o%20tr%C3%ACnh.pdf', NULL, 412),
  ('66666666-6666-4666-8666-666666660003', 'Bài giảng Lập trình hướng đối tượng Java - Thầy Sơn (2020)', 'INT1332', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%201/L%E1%BA%ADp%20tr%C3%ACnh%20h%C6%B0%E1%BB%9Bng%20%C4%91%E1%BB%91i%20t%C6%B0%E1%BB%A3ng%20-%20JAVA/Slide%20-%20Th%E1%BA%A7y%20S%C6%A1n/Bai%20giang%20-%20LTHDT%20-%202020.pdf', NULL, 495),
  ('66666666-6666-4666-8666-666666660004', 'Câu hỏi ôn tập An toàn và bảo mật HTTT (Chương 1-4)', 'SEC1301', '2024-2025', 'HK2', 'Giữa kỳ',
   'https://raw.githubusercontent.com/khoivux/DocsPTIT/main/N%C4%83m%203%20k%C3%AC%202/An%20to%C3%A0n%20v%C3%A0%20b%E1%BA%A3o%20m%E1%BA%ADt%20HTTT/C%C3%A2u%20h%E1%BB%8Fi%20C1-4.pdf', NULL, 340),
  ('66666666-6666-4666-8666-666666660005', 'Giáo trình PTIT: Nhập môn Công nghệ phần mềm', 'INT1340', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Nh%E1%BA%ADp%20m%C3%B4n%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m%20-%202016.pdf', NULL, 389),
  ('66666666-6666-4666-8666-666666660006', 'Giáo trình PTIT: Kiến trúc và thiết kế phần mềm', 'INT1340', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Gi%C3%A1o%20tr%C3%ACnh%20Ki%E1%BA%BFn%20tr%C3%BAc%20v%C3%A0%20thi%E1%BA%BFt%20k%E1%BA%BF%20ph%E1%BA%A7n%20m%E1%BB%81m%20-%202017.pdf', NULL, 310),
  ('66666666-6666-4666-8666-666666660007', 'Giáo trình PTIT: Quản lý dự án phần mềm', 'INT1340', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/B%C3%A0i%20gi%E1%BA%A3ng%20Qu%E1%BA%A3n%20l%C3%BD%20d%E1%BB%B1%20%C3%A1n%20ph%E1%BA%A7n%20m%E1%BB%81m.pdf', NULL, 275),
  ('66666666-6666-4666-8666-666666660008', 'Giáo trình PTIT: Phân tích & Đảm bảo chất lượng phần mềm', 'INT1340', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Ph%C3%A2n%20t%C3%ADch%20thi%E1%BA%BFt%20k%E1%BA%BF%20%C4%91%E1%BA%A3m%20b%E1%BA%A3o%20ch%E1%BA%A5t%20l%C6%B0%E1%BB%A3ng%20ph%E1%BA%A7n%20m%E1%BB%81m.pdf', NULL, 250),
  ('66666666-6666-4666-8666-666666660009', 'Giáo trình PTIT: Phân tích và thiết kế HTTT', 'INT1342', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Gi%C3%A1o%20tr%C3%ACnh%20ph%C3%A2n%20t%C3%ADch%20v%C3%A0%20thi%E1%BA%BFt%20k%E1%BA%BF%20h%E1%BB%87%20th%E1%BB%91ng%20th%C3%B4ng%20tin%20-%202013.pdf', NULL, 332),
  ('66666666-6666-4666-8666-666666660010', 'Giáo trình PTIT: Nhập môn Trí tuệ nhân tạo (AI)', 'INT1341', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Nh%E1%BA%ADp%20m%C3%B4n%20tr%C3%AD%20tu%E1%BB%87%20nh%C3%A2n%20t%E1%BA%A1o%20-%202015.pdf', NULL, 428),
  ('66666666-6666-4666-8666-666666660011', 'Giáo trình PTIT: Kho dữ liệu và kỹ thuật khai phá', 'INT1341', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Gi%C3%A1o%20tr%C3%ACnh%20Kho%20d%E1%BB%AF%20li%E1%BB%87u%20v%C3%A0%20k%E1%BB%B9%20thu%E1%BA%ADt%20khai%20ph%C3%A1%20-%202018.pdf', NULL, 265),
  ('66666666-6666-4666-8666-666666660012', 'Giáo trình PTIT: Ngôn ngữ lập trình C++', 'INT1155', '2024-2025', 'HK1', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Ng%C3%B4n%20ng%E1%BB%AF%20l%E1%BA%ADp%20tr%C3%ACnh%20C%2B%2B.pdf', NULL, 460),
  ('66666666-6666-4666-8666-666666660013', 'Giáo trình PTIT: Tin học cơ sở 2 (C)', 'INT1155', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Tin%20h%E1%BB%8Dc%20c%C6%A1%20s%E1%BB%9F%202%20-%202016.pdf', NULL, 395),
  ('66666666-6666-4666-8666-666666660014', 'Giáo trình PTIT: Ngôn ngữ lập trình Java', 'INT1332', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Ng%C3%B4n%20ng%E1%BB%AF%20l%E1%BA%ADp%20tr%C3%ACnh%20Java.pdf', NULL, 418),
  ('66666666-6666-4666-8666-666666660015', 'Giáo trình PTIT: Phát triển ứng dụng di động (Android)', 'INT1434', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Ph%C3%A1t%20tri%E1%BB%83n%20%E1%BB%A9ng%20d%E1%BB%A5ng%20cho%20c%C3%A1c%20thi%E1%BA%BFt%20b%E1%BB%8B%20di%20%C4%91%E1%BB%99ng.pdf', NULL, 290),
  ('66666666-6666-4666-8666-666666660016', 'Giáo trình PTIT: Phát triển phần mềm hướng dịch vụ (SOA)', 'INT1434', '2024-2025', 'HK2', 'Đề cương',
   'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/main/Ph%C3%A1t%20tri%E1%BB%83n%20ph%E1%BA%A7n%20m%E1%BB%81m%20h%C6%B0%E1%BB%9Bng%20d%E1%BB%8Bch%20v%E1%BB%A5.pdf', NULL, 224)
) AS v(id, title, subject_code, academic_year, semester, exam_type, file_url, answer_file_url, download_count)
JOIN public.subjects s ON s.subject_code = v.subject_code
JOIN public.users u ON u.email = 'admin@ptit.edu.vn'
ON CONFLICT (id) DO NOTHING;
