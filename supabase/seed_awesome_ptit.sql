-- =====================================================================
-- PTIT Exam Hub — 124 Tài liệu & Đề thi mới từ GitHub PTIT
-- Nguồn: ToiGhetPTIT/awesome-ptit, NgTienHungg/PTIT-Source, OOP D21
-- =====================================================================

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Slide Bài giảng Pháp luật và sở hữu trí tuệ', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/BSA12117_Ph%C3%A1p%20lu%E1%BA%ADt%20v%C3%A0%20s%E1%BB%9F%20h%E1%BB%AFu%20tr%C3%AD%20tu%E1%BB%87/T%C3%A0i%20li%E1%BB%87u/Slide%20B%C3%A0i%20gi%E1%BA%A3ng%20Ph%C3%A1p%20lu%E1%BA%ADt%20v%C3%A0%20s%E1%BB%9F%20h%E1%BB%AFu%20tr%C3%AD%20tu%E1%BB%87.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Pháp luật%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/BSA12117_Ph%C3%A1p%20lu%E1%BA%ADt%20v%C3%A0%20s%E1%BB%9F%20h%E1%BB%AFu%20tr%C3%AD%20tu%E1%BB%87/T%C3%A0i%20li%E1%BB%87u/Slide%20B%C3%A0i%20gi%E1%BA%A3ng%20Ph%C3%A1p%20lu%E1%BA%ADt%20v%C3%A0%20s%E1%BB%9F%20h%E1%BB%AFu%20tr%C3%AD%20tu%E1%BB%87.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] BTN Điện tử số - Bài 1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/B%C3%A0i%20t%E1%BA%ADp/BTN%20%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91%20-%20B%C3%A0i%201.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Điện tử số%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/B%C3%A0i%20t%E1%BA%ADp/BTN%20%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91%20-%20B%C3%A0i%201.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] BTN Điện tử số - Bài 2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/B%C3%A0i%20t%E1%BA%ADp/BTN%20%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91%20-%20B%C3%A0i%202.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Điện tử số%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/B%C3%A0i%20t%E1%BA%ADp/BTN%20%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91%20-%20B%C3%A0i%202.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 1 2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%201_2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Điện tử số%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%201_2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 3 P1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%203_P1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Điện tử số%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%203_P1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 3 P2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%203_P2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Điện tử số%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%203_P2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 4', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%204.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Điện tử số%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/ELE1309_%C4%90i%E1%BB%87n%20t%E1%BB%AD%20s%E1%BB%91/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%204.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] TRR1 Slide chữa 7 bài cuối CodePTIT', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/B%C3%A0i%20t%E1%BA%ADp/Thuy%E1%BA%BFt%20tr%C3%ACnh/TRR1_Slide%20ch%E1%BB%AFa%207%20b%C3%A0i%20cu%E1%BB%91i%20CodePTIT.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/B%C3%A0i%20t%E1%BA%ADp/Thuy%E1%BA%BFt%20tr%C3%ACnh/TRR1_Slide%20ch%E1%BB%AFa%207%20b%C3%A0i%20cu%E1%BB%91i%20CodePTIT.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] TRR1 Tài liệu chữa 7 bài cuối CodePTIT', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/B%C3%A0i%20t%E1%BA%ADp/Thuy%E1%BA%BFt%20tr%C3%ACnh/TRR1_T%C3%A0i%20li%E1%BB%87u%20ch%E1%BB%AFa%207%20b%C3%A0i%20cu%E1%BB%91i%20CodePTIT.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/B%C3%A0i%20t%E1%BA%ADp/Thuy%E1%BA%BFt%20tr%C3%ACnh/TRR1_T%C3%A0i%20li%E1%BB%87u%20ch%E1%BB%AFa%207%20b%C3%A0i%20cu%E1%BB%91i%20CodePTIT.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài tập - Bài toán liệt kê', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/B%C3%A0i%20t%E1%BA%ADp%20-%20B%C3%A0i%20to%C3%A1n%20li%E1%BB%87t%20k%C3%AA.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/B%C3%A0i%20t%E1%BA%ADp%20-%20B%C3%A0i%20to%C3%A1n%20li%E1%BB%87t%20k%C3%AA.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài tập - Bài toán tồn tại', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/B%C3%A0i%20t%E1%BA%ADp%20-%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%93n%20t%E1%BA%A1i.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/B%C3%A0i%20t%E1%BA%ADp%20-%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%93n%20t%E1%BA%A1i.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 0. Giới thiệu môn học Toán rời rạc 1 (Intro - Discrete Mathematics 1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%200.%20Gi%E1%BB%9Bi%20thi%E1%BB%87u%20m%C3%B4n%20h%E1%BB%8Dc%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201%20(Intro%20-%20Discrete%20Mathematics%201).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%200.%20Gi%E1%BB%9Bi%20thi%E1%BB%87u%20m%C3%B4n%20h%E1%BB%8Dc%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201%20(Intro%20-%20Discrete%20Mathematics%201).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 1. Một số kiến thức cơ bản (Background - Discrete Mathematics 1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%201.%20M%E1%BB%99t%20s%E1%BB%91%20ki%E1%BA%BFn%20th%E1%BB%A9c%20c%C6%A1%20b%E1%BA%A3n%20(Background%20-%20Discrete%20Mathematics%201).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%201.%20M%E1%BB%99t%20s%E1%BB%91%20ki%E1%BA%BFn%20th%E1%BB%A9c%20c%C6%A1%20b%E1%BA%A3n%20(Background%20-%20Discrete%20Mathematics%201).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 2. Bài toán đếm (Counting - Discrete Mathematics 1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%202.%20B%C3%A0i%20to%C3%A1n%20%C4%91%E1%BA%BFm%20(Counting%20-%20Discrete%20Mathematics%201).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%202.%20B%C3%A0i%20to%C3%A1n%20%C4%91%E1%BA%BFm%20(Counting%20-%20Discrete%20Mathematics%201).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 3. Bài toán liệt kê (Listing - Discrete Mathematics 1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%203.%20B%C3%A0i%20to%C3%A1n%20li%E1%BB%87t%20k%C3%AA%20(Listing%20-%20Discrete%20Mathematics%201).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%203.%20B%C3%A0i%20to%C3%A1n%20li%E1%BB%87t%20k%C3%AA%20(Listing%20-%20Discrete%20Mathematics%201).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 4. Bài toán tối ưu (Optimization - Discrete Mathematics 1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%204.%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%91i%20%C6%B0u%20(Optimization%20-%20Discrete%20Mathematics%201).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%204.%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%91i%20%C6%B0u%20(Optimization%20-%20Discrete%20Mathematics%201).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chương 5. Bài toán tồn tại (Existing - Discrete Mathematics 1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%205.%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%93n%20t%E1%BA%A1i%20(Existing%20-%20Discrete%20Mathematics%201).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ch%C6%B0%C6%A1ng%205.%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%93n%20t%E1%BA%A1i%20(Existing%20-%20Discrete%20Mathematics%201).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 1- Introduction Logic v1.1 (1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/1-%20Introduction%20Logic%20v1.1%20(1).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/1-%20Introduction%20Logic%20v1.1%20(1).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 2-Counting (1)', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/2-Counting%20(1).pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/2-Counting%20(1).pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 2-Counting', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/2-Counting.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/2-Counting.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 3-Listing', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/3-Listing.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/3-Listing.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 4-Optimization', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/4-Optimization.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/4-Optimization.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] chuong5', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/chuong5.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/C%C3%B4%20Qu%E1%BB%B3nh/chuong5.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Discrete math', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Discrete_math.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Discrete_math.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Luyện tập - Bài tập lập trình', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Luy%E1%BB%87n%20t%E1%BA%ADp%20-%20B%C3%A0i%20t%E1%BA%ADp%20l%E1%BA%ADp%20tr%C3%ACnh.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Luy%E1%BB%87n%20t%E1%BA%ADp%20-%20B%C3%A0i%20t%E1%BA%ADp%20l%E1%BA%ADp%20tr%C3%ACnh.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Luyện tập - Câu hỏi trắc nghiệm 1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Luy%E1%BB%87n%20t%E1%BA%ADp%20-%20C%C3%A2u%20h%E1%BB%8Fi%20tr%E1%BA%AFc%20nghi%E1%BB%87m%201.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Luy%E1%BB%87n%20t%E1%BA%ADp%20-%20C%C3%A2u%20h%E1%BB%8Fi%20tr%E1%BA%AFc%20nghi%E1%BB%87m%201.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Luyện tập - Câu hỏi trắc nghiệm 2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Luy%E1%BB%87n%20t%E1%BA%ADp%20-%20C%C3%A2u%20h%E1%BB%8Fi%20tr%E1%BA%AFc%20nghi%E1%BB%87m%202.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Luy%E1%BB%87n%20t%E1%BA%ADp%20-%20C%C3%A2u%20h%E1%BB%8Fi%20tr%E1%BA%AFc%20nghi%E1%BB%87m%202.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Ngân hàng câu hỏi thi tự luận Toán rời rạc 1 2019', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ng%C3%A2n%20h%C3%A0ng%20c%C3%A2u%20h%E1%BB%8Fi%20thi%20t%E1%BB%B1%20lu%E1%BA%ADn%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201_2019.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Ng%C3%A2n%20h%C3%A0ng%20c%C3%A2u%20h%E1%BB%8Fi%20thi%20t%E1%BB%B1%20lu%E1%BA%ADn%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201_2019.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Sách Hướng dẫn học tập Toán rời rạc - Ths.Nguyễn Duy Phương', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/S%C3%A1ch%20H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn%20h%E1%BB%8Dc%20t%E1%BA%ADp%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%20-%20Ths.Nguy%E1%BB%85n%20Duy%20Ph%C6%B0%C6%A1ng.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/S%C3%A1ch%20H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn%20h%E1%BB%8Dc%20t%E1%BA%ADp%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%20-%20Ths.Nguy%E1%BB%85n%20Duy%20Ph%C6%B0%C6%A1ng.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 26-27 HK1 CQ TRR1 NH99 HLR.pptx', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/26-27%20HK1%20CQ%20TRR1%20NH99%20HLR.pptx.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/26-27%20HK1%20CQ%20TRR1%20NH99%20HLR.pptx.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] C1 Slide TRR1 HuyInit', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C1%20Slide_TRR1_HuyInit.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C1%20Slide_TRR1_HuyInit.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] C2 Slide TRR1 HuyInit', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C2%20Slide_TRR1_HuyInit.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C2%20Slide_TRR1_HuyInit.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] C3 Slide TRR1 HuyInit', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C3%20Slide_TRR1_HuyInit.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C3%20Slide_TRR1_HuyInit.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] C4 Slide TRR1 HuyInit', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C4%20Slide_TRR1_HuyInit.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C4%20Slide_TRR1_HuyInit.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] C5 Slide TRR1 HuyInit', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C5%20Slide_TRR1_HuyInit.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/C5%20Slide_TRR1_HuyInit.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Ngân hàng câu hỏi ToanRoiRac1 BT', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/Ng%C3%A2n%20h%C3%A0ng%20c%C3%A2u%20h%E1%BB%8Fi%20ToanRoiRac1_BT.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20Nguy%E1%BB%85n%20Quang%20Huy%20(Huy%20Init)/Ng%C3%A2n%20h%C3%A0ng%20c%C3%A2u%20h%E1%BB%8Fi%20ToanRoiRac1_BT.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] CHUONG 1 TRR1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%201%20TRR1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%201%20TRR1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] CHUONG 2 TRR1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%202%20TRR1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%202%20TRR1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] CHUONG 3 TRR1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%203%20TRR1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%203%20TRR1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] CHUONG 4 TRR1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%204%20TRR1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%204%20TRR1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] CHUONG 5 TRR1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%205%20TRR1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20V%C5%A9%20V%C4%83n%20Tho%E1%BA%A3/CHUONG%205%20TRR1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài giảng Bài toán tối ưu - Thầy Đào Đức Tú', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA/B%C3%A0i%20gi%E1%BA%A3ng%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%91i%20%C6%B0u%20-%20Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA/B%C3%A0i%20gi%E1%BA%A3ng%20B%C3%A0i%20to%C3%A1n%20t%E1%BB%91i%20%C6%B0u%20-%20Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài giảng So sánh Phương pháp sinh và Quay lui - Thầy Đào Đức Tú', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA/B%C3%A0i%20gi%E1%BA%A3ng%20So%20s%C3%A1nh%20Ph%C6%B0%C6%A1ng%20ph%C3%A1p%20sinh%20v%C3%A0%20Quay%20lui%20-%20Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA/B%C3%A0i%20gi%E1%BA%A3ng%20So%20s%C3%A1nh%20Ph%C6%B0%C6%A1ng%20ph%C3%A1p%20sinh%20v%C3%A0%20Quay%20lui%20-%20Th%E1%BA%A7y%20%C4%90%C3%A0o%20%C4%90%E1%BB%A9c%20T%C3%BA.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Tut02 sol', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Tut02_sol.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/Tut02_sol.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Đề cương chi tiết học phần - Toán rời rạc 1', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/%C4%90%E1%BB%81%20c%C6%B0%C6%A1ng%20chi%20ti%E1%BA%BFt%20h%E1%BB%8Dc%20ph%E1%BA%A7n%20-%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/INT1358_To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201/T%C3%A0i%20li%E1%BB%87u/%C4%90%E1%BB%81%20c%C6%B0%C6%A1ng%20chi%20ti%E1%BA%BFt%20h%E1%BB%8Dc%20ph%E1%BA%A7n%20-%20To%C3%A1n%20r%E1%BB%9Di%20r%E1%BA%A1c%201.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài tập chuẩn bị thuyết trình', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/B%C3%A0i%20t%E1%BA%ADp%20chu%E1%BA%A9n%20b%E1%BB%8B%20thuy%E1%BA%BFt%20tr%C3%ACnh.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/B%C3%A0i%20t%E1%BA%ADp%20chu%E1%BA%A9n%20b%E1%BB%8B%20thuy%E1%BA%BFt%20tr%C3%ACnh.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] 271 từ làm nên bài diễn văn vĩ đại nhất lịch sử nh', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/271%20t%E1%BB%AB%20l%C3%A0m%20n%C3%AAn%20b%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20v%C4%A9%20%C4%91%E1%BA%A1i%20nh%E1%BA%A5t%20l%E1%BB%8Bch%20s%E1%BB%AD%20nh.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/271%20t%E1%BB%AB%20l%C3%A0m%20n%C3%AAn%20b%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20v%C4%A9%20%C4%91%E1%BA%A1i%20nh%E1%BA%A5t%20l%E1%BB%8Bch%20s%E1%BB%AD%20nh.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Albert Einstein và bài phát biểu về giáo dục', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/Albert%20Einstein%20v%C3%A0%20b%C3%A0i%20ph%C3%A1t%20bi%E1%BB%83u%20v%E1%BB%81%20gi%C3%A1o%20d%E1%BB%A5c.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/Albert%20Einstein%20v%C3%A0%20b%C3%A0i%20ph%C3%A1t%20bi%E1%BB%83u%20v%E1%BB%81%20gi%C3%A1o%20d%E1%BB%A5c.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài diễn văn bất hủ của mục sư Martin Luther King', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20b%E1%BA%A5t%20h%E1%BB%A7%20c%E1%BB%A7a%20m%E1%BB%A5c%20s%C6%B0%20Martin%20Luther%20King.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20b%E1%BA%A5t%20h%E1%BB%A7%20c%E1%BB%A7a%20m%E1%BB%A5c%20s%C6%B0%20Martin%20Luther%20King.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài diễn văn của GS Tùng Nhật Vân', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20c%E1%BB%A7a%20GS%20T%C3%B9ng%20Nh%E1%BA%ADt%20V%C3%A2n.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20c%E1%BB%A7a%20GS%20T%C3%B9ng%20Nh%E1%BA%ADt%20V%C3%A2n.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bài diễn văn đi vào lịch sử nước Mỹ của Tổng thống', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20%C4%91i%20v%C3%A0o%20l%E1%BB%8Bch%20s%E1%BB%AD%20n%C6%B0%E1%BB%9Bc%20M%E1%BB%B9%20c%E1%BB%A7a%20T%E1%BB%95ng%20th%E1%BB%91ng.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%C3%A0i%20di%E1%BB%85n%20v%C4%83n%20%C4%91i%20v%C3%A0o%20l%E1%BB%8Bch%20s%E1%BB%AD%20n%C6%B0%E1%BB%9Bc%20M%E1%BB%B9%20c%E1%BB%A7a%20T%E1%BB%95ng%20th%E1%BB%91ng.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Bức thư của Abraham Lincoln – Tổng thống thứ 16 củ', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%E1%BB%A9c%20th%C6%B0%20c%E1%BB%A7a%20Abraham%20Lincoln%20%E2%80%93%20T%E1%BB%95ng%20th%E1%BB%91ng%20th%E1%BB%A9%2016%20c%E1%BB%A7.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/B%E1%BB%A9c%20th%C6%B0%20c%E1%BB%A7a%20Abraham%20Lincoln%20%E2%80%93%20T%E1%BB%95ng%20th%E1%BB%91ng%20th%E1%BB%A9%2016%20c%E1%BB%A7.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Chủ tịch Hồ Chí Minh và lá thư khai trường', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/Ch%E1%BB%A7%20t%E1%BB%8Bch%20H%E1%BB%93%20Ch%C3%AD%20Minh%20v%C3%A0%20l%C3%A1%20th%C6%B0%20khai%20tr%C6%B0%E1%BB%9Dng.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/Ch%E1%BB%A7%20t%E1%BB%8Bch%20H%E1%BB%93%20Ch%C3%AD%20Minh%20v%C3%A0%20l%C3%A1%20th%C6%B0%20khai%20tr%C6%B0%E1%BB%9Dng.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Nick Vujicic chào Việt Nam', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/Nick%20Vujicic%20ch%C3%A0o%20Vi%E1%BB%87t%20Nam.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/Nick%20Vujicic%20ch%C3%A0o%20Vi%E1%BB%87t%20Nam.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] Nước mắt Philippines và bài phát biểu khiến thế gi', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/N%C6%B0%E1%BB%9Bc%20m%E1%BA%AFt%20Philippines%20v%C3%A0%20b%C3%A0i%20ph%C3%A1t%20bi%E1%BB%83u%20khi%E1%BA%BFn%20th%E1%BA%BF%20gi.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/M%E1%BB%99t%20s%E1%BB%91%20b%C3%A0i%20thuy%E1%BA%BFt%20tr%C3%ACnh%20n%E1%BB%95i%20ti%E1%BA%BFng/N%C6%B0%E1%BB%9Bc%20m%E1%BA%AFt%20Philippines%20v%C3%A0%20b%C3%A0i%20ph%C3%A1t%20bi%E1%BB%83u%20khi%E1%BA%BFn%20th%E1%BA%BF%20gi.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[awesome-ptit] SKD1101 Bài giảng KN Thuyết trình', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/SKD1101_B%C3%A0i%20gi%E1%BA%A3ng%20KN%20Thuy%E1%BA%BFt%20tr%C3%ACnh.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/main/SKD1101_K%E1%BB%B9%20n%C4%83ng%20thuy%E1%BA%BFt%20tr%C3%ACnh/SKD1101_B%C3%A0i%20gi%E1%BA%A3ng%20KN%20Thuy%E1%BA%BFt%20tr%C3%ACnh.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 1 Tổng quan', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/1%20T%E1%BB%95ng%20quan.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/1%20T%E1%BB%95ng%20quan.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 2 Các kiểu dữ liệu', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/2%20C%C3%A1c%20ki%E1%BB%83u%20d%E1%BB%AF%20li%E1%BB%87u.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/2%20C%C3%A1c%20ki%E1%BB%83u%20d%E1%BB%AF%20li%E1%BB%87u.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 3 Cấu trúc điều khiển', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/3%20C%E1%BA%A5u%20tr%C3%BAc%20%C4%91i%E1%BB%81u%20khi%E1%BB%83n.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/3%20C%E1%BA%A5u%20tr%C3%BAc%20%C4%91i%E1%BB%81u%20khi%E1%BB%83n.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 4 Hàm', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/4%20H%C3%A0m.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/4%20H%C3%A0m.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 5 Mảng và chuỗi ký tự', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/5%20M%E1%BA%A3ng%20v%C3%A0%20chu%E1%BB%97i%20k%C3%BD%20t%E1%BB%B1.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/5%20M%E1%BA%A3ng%20v%C3%A0%20chu%E1%BB%97i%20k%C3%BD%20t%E1%BB%B1.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 6 Cấu trúc và file', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/6%20C%E1%BA%A5u%20tr%C3%BAc%20v%C3%A0%20file.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/6%20C%E1%BA%A5u%20tr%C3%BAc%20v%C3%A0%20file.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Bài Tập C 1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/B%C3%A0i%20T%E1%BA%ADp%20C%201.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/B%C3%A0i%20T%E1%BA%ADp%20C%201.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Bài Tập C 2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/B%C3%A0i%20T%E1%BA%ADp%20C%202.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/B%C3%A0i%20T%E1%BA%ADp%20C%202.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Bài Tập C 3', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/B%C3%A0i%20T%E1%BA%ADp%20C%203.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/B%C3%A0i%20T%E1%BA%ADp%20C%203.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Các hàm trong tư viện math.h', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/C%C3%A1c%20h%C3%A0m%20trong%20t%C6%B0%20vi%E1%BB%87n%20math.h.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/C%C3%A1c%20h%C3%A0m%20trong%20t%C6%B0%20vi%E1%BB%87n%20math.h.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Tài liệu CLB ProPTIT', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/T%C3%A0i%20li%E1%BB%87u%20CLB%20ProPTIT.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Tin học cơ sở%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/CodePTIT%20-%20C/Slides/T%C3%A0i%20li%E1%BB%87u%20CLB%20ProPTIT.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Array Sorting', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/Array%20Sorting.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/Array%20Sorting.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] BackTracking', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/BackTracking.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/BackTracking.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] BruteForce', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/BruteForce.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/BruteForce.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] ClassInCPP', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/ClassInCPP.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/ClassInCPP.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] DynamicProgramming', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/DynamicProgramming.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/DynamicProgramming.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Greedy', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/Greedy.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/Greedy.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] Numbers', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/Numbers.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Lập trình%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/SAMSUNG/T%C3%A0i%20li%E1%BB%87u%20th%E1%BA%A7y%20Nguy%E1%BB%85n%20Xu%C3%A2n%20Huy%20(HUST)/Numbers.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 0 Intro TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/0_Intro_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/0_Intro_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 1 Notations TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/1_Notations_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/1_Notations_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 2 Representation TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/2_Representation_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/2_Representation_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 3 Search TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/3_Search_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/3_Search_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 4-EulerHamilton TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/4-EulerHamilton_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/4-EulerHamilton_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 5 SpanningTree TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/5_SpanningTree_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/5_SpanningTree_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 6 ShortestPath TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/6_ShortestPath_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/6_ShortestPath_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 7 MaximumFlow TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/7_MaximumFlow_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/7_MaximumFlow_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[PTIT-Source] 8 GraphColoring TRR2', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/8_GraphColoring_TRR2.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE name ILIKE '%Toán rời rạc%' ORDER BY length(name) ASC LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/main/TRR%202/Slides/8_GraphColoring_TRR2.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] JKT080. ĐỔI DẤU', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/E22_TH1/%C4%90%E1%BB%80%20KH%C3%93/JKT080.%20%C4%90%E1%BB%94I%20D%E1%BA%A4U.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/E22_TH1/%C4%90%E1%BB%80%20KH%C3%93/JKT080.%20%C4%90%E1%BB%94I%20D%E1%BA%A4U.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] JP---. BÁO CÁO THỰC TẬP THEO CA', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/E22_TH1/%C4%90%E1%BB%80%20KH%C3%93/JP---.%20B%C3%81O%20C%C3%81O%20TH%E1%BB%B0C%20T%E1%BA%ACP%20THEO%20CA.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/E22_TH1/%C4%90%E1%BB%80%20KH%C3%93/JP---.%20B%C3%81O%20C%C3%81O%20TH%E1%BB%B0C%20T%E1%BA%ACP%20THEO%20CA.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Chương 4. MẢNG - XÂU KÝ TỰ', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/SLIDE/Ch%C6%B0%C6%A1ng%204.%20M%E1%BA%A2NG%20-%20X%C3%82U%20K%C3%9D%20T%E1%BB%B0.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/SLIDE/Ch%C6%B0%C6%A1ng%204.%20M%E1%BA%A2NG%20-%20X%C3%82U%20K%C3%9D%20T%E1%BB%B0.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Chương 5. XỬ LÝ NGOẠI LỆ', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/SLIDE/Ch%C6%B0%C6%A1ng%205.%20X%E1%BB%AC%20L%C3%9D%20NGO%E1%BA%A0I%20L%E1%BB%86.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/SLIDE/Ch%C6%B0%C6%A1ng%205.%20X%E1%BB%AC%20L%C3%9D%20NGO%E1%BA%A0I%20L%E1%BB%86.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Chương 6. VÀO RA FILE', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/SLIDE/Ch%C6%B0%C6%A1ng%206.%20V%C3%80O%20RA%20FILE.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/SLIDE/Ch%C6%B0%C6%A1ng%206.%20V%C3%80O%20RA%20FILE.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 000-GioiThieuMonHoc', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/000-GioiThieuMonHoc.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/000-GioiThieuMonHoc.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 00 Introduction to Java', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/00_Introduction%20to%20Java.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/00_Introduction%20to%20Java.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 01 Array String', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/01_Array_String.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/01_Array_String.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 02 OOP Concepts', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/02_OOP%20Concepts.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/02_OOP%20Concepts.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 02 Parameter', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/02_Parameter.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/02_Parameter.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 03 ArrayLists', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/03_ArrayLists.pptx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/03_ArrayLists.pptx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 03 Classes and Objects', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/03_Classes%20and%20Objects.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/03_Classes%20and%20Objects.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 04 1.Exceptions', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/04_1.Exceptions.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/04_1.Exceptions.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 04 2.Java IO Stream', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/04_2.Java%20IO%20Stream.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/04_2.Java%20IO%20Stream.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] 04 Exception IO', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/04_Exception_IO.pptx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/04_Exception_IO.pptx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] JDBC 1', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/JDBC%201.ppt', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/JDBC%201.ppt');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] JDBC 3', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/JDBC%203.pptx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/JDBC%203.pptx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Yeu cau Bai tap nhom', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/Yeu%20cau%20Bai%20tap%20nhom.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Slide/Yeu%20cau%20Bai%20tap%20nhom.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Bai giang - LTHDT - 2020', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Tham%20khao/Bai%20giang%20-%20LTHDT%20-%202020.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Tham%20khao/Bai%20giang%20-%20LTHDT%20-%202020.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Introduction to Java Programming and Data Structures', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Tham%20khao/Introduction%20to%20Java%20Programming%20and%20Data%20Structures.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/Tham%20khao/Introduction%20to%20Java%20Programming%20and%20Data%20Structures.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] BĐHP - INT1332 - N06 - 2024', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90I%E1%BB%82M%20THI%20C%C3%81C%20KHO%C3%81/PDF/B%C4%90HP%20-%20INT1332%20-%20N06%20-%202024.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90I%E1%BB%82M%20THI%20C%C3%81C%20KHO%C3%81/PDF/B%C4%90HP%20-%20INT1332%20-%20N06%20-%202024.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] BĐHP - INT1332 - Thầy Sơn 2023', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90I%E1%BB%82M%20THI%20C%C3%81C%20KHO%C3%81/PDF/B%C4%90HP%20-%20INT1332%20-%20Th%E1%BA%A7y%20S%C6%A1n%202023.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90I%E1%BB%82M%20THI%20C%C3%81C%20KHO%C3%81/PDF/B%C4%90HP%20-%20INT1332%20-%20Th%E1%BA%A7y%20S%C6%A1n%202023.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] BĐHP - INT1332 - Thầy Sơn 2024', s.id, '2024-2025', 'HK1', 'Đề cương', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90I%E1%BB%82M%20THI%20C%C3%81C%20KHO%C3%81/PDF/B%C4%90HP%20-%20INT1332%20-%20Th%E1%BA%A7y%20S%C6%A1n%202024.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90I%E1%BB%82M%20THI%20C%C3%81C%20KHO%C3%81/PDF/B%C4%90HP%20-%20INT1332%20-%20Th%E1%BA%A7y%20S%C6%A1n%202024.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] JP---. BÁO CÁO THỰC TẬP THEO CA', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/JP---.%20B%C3%81O%20C%C3%81O%20TH%E1%BB%B0C%20T%E1%BA%ACP%20THEO%20CA.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/JP---.%20B%C3%81O%20C%C3%81O%20TH%E1%BB%B0C%20T%E1%BA%ACP%20THEO%20CA.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] CAU TRUC DE THI JAVA 2023', s.id, '2024-2025', 'HK1', 'Cuối kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/CAU%20TRUC%20DE%20THI%20JAVA%202023.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/CAU%20TRUC%20DE%20THI%20JAVA%202023.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Thi Học kỳ 1 - Năm học 2023 - 2024 - D21CN + AT', s.id, '2024-2025', 'HK1', 'Cuối kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202023%20-%202024%20-%20D21CN%20%2B%20AT.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202023%20-%202024%20-%20D21CN%20%2B%20AT.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Thi Học kỳ 1 - Năm học 2024 - 2025 - D22CN + AT', s.id, '2024-2025', 'HK1', 'Cuối kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025%20-%20D22CN%20%2B%20AT.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025%20-%20D22CN%20%2B%20AT.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Thi Học kỳ 1 - Năm học 2025 - 2026 - D23CN + AT', s.id, '2024-2025', 'HK1', 'Cuối kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026%20-%20D23CN%20%2B%20AT.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026%20-%20D23CN%20%2B%20AT.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Thi Học kỳ 1 - Năm học 2025 - 2026 - E23CN', s.id, '2024-2025', 'HK1', 'Cuối kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026%20-%20E23CN.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%201%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026%20-%20E23CN.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Thi Học kỳ Đông - Năm học 2025 - 2026', s.id, '2024-2025', 'HK1', 'Cuối kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%20%C4%90%C3%B4ng%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/THI%20CU%E1%BB%90I%20K%E1%BB%B2/Thi%20H%E1%BB%8Dc%20k%E1%BB%B3%20%C4%90%C3%B4ng%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] ĐỀ THI CÔ VÂN ANH', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/TH%E1%BB%B0C%20H%C3%80NH/%C4%90%E1%BB%80%20THI%20C%C3%94%20V%C3%82N%20ANH.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/TH%E1%BB%B0C%20H%C3%80NH/%C4%90%E1%BB%80%20THI%20C%C3%94%20V%C3%82N%20ANH.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] ĐỀ THI THẦY SƠN', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/TH%E1%BB%B0C%20H%C3%80NH/%C4%90%E1%BB%80%20THI%20TH%E1%BA%A6Y%20S%C6%A0N.pdf', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/TH%E1%BB%B0C%20H%C3%80NH/%C4%90%E1%BB%80%20THI%20TH%E1%BA%A6Y%20S%C6%A0N.pdf');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] KIEM TRA KY HE 13.07 + Bài số 1 D22 N06', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202023%20-%202024/KIEM%20TRA%20KY%20HE%2013.07%20%2B%20B%C3%A0i%20s%E1%BB%91%201%20D22_N06.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202023%20-%202024/KIEM%20TRA%20KY%20HE%2013.07%20%2B%20B%C3%A0i%20s%E1%BB%91%201%20D22_N06.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] KIỂM TRA GIỮA KỲ', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202023%20-%202024/KI%E1%BB%82M%20TRA%20GI%E1%BB%AEA%20K%E1%BB%B2.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202023%20-%202024/KI%E1%BB%82M%20TRA%20GI%E1%BB%AEA%20K%E1%BB%B2.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Kiểm tra lần 1 - 19.07.2025', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%201%20-%2019.07.2025.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%201%20-%2019.07.2025.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Kiểm tra lần 2 - 26.07.2025', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%202%20-%2026.07.2025.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%202%20-%2026.07.2025.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Đề Minh hoạ - Ngày 11.07.2025', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025/%C4%90%E1%BB%81%20Minh%20ho%E1%BA%A1%20-%20Ng%C3%A0y%2011.07.2025.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%203%20-%20N%C4%83m%20h%E1%BB%8Dc%202024%20-%202025/%C4%90%E1%BB%81%20Minh%20ho%E1%BA%A1%20-%20Ng%C3%A0y%2011.07.2025.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Kiểm tra lần 1 - 05.11.2025', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%20%C4%90%C3%B4ng%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%201%20-%2005.11.2025.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%20%C4%90%C3%B4ng%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%201%20-%2005.11.2025.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Kiểm tra lần 2 - 12.11.2025', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%20%C4%90%C3%B4ng%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%202%20-%2012.11.2025.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/H%E1%BB%8Dc%20k%E1%BB%B3%20%C4%90%C3%B4ng%20-%20N%C4%83m%20h%E1%BB%8Dc%202025%20-%202026/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%202%20-%2012.11.2025.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] Kiểm tra lần 2 -', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/K%E1%BB%B3%20Xu%C3%A2n%20-%202025/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%202%20-.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/K%E1%BB%B3%20Xu%C3%A2n%20-%202025/Ki%E1%BB%83m%20tra%20l%E1%BA%A7n%202%20-.docx');

INSERT INTO public.exams (title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, uploaded_by, approval_status, download_count)
SELECT '[OOP-D21] LUYỆN TẬP VẼ HÌNH BẰNG SỐ VÀ KÝ TỰ - Ngày 03.10.2025', s.id, '2024-2025', 'HK1', 'Giữa kỳ', 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/LUY%E1%BB%86N%20T%E1%BA%ACP%20V%E1%BA%BC%20H%C3%8CNH%20B%E1%BA%B0NG%20S%E1%BB%90%20V%C3%80%20K%C3%9D%20T%E1%BB%B0%20-%20Ng%C3%A0y%2003.10.2025.docx', 'github', (SELECT id FROM public.users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1), 'approved', 15
FROM (SELECT (SELECT id FROM public.subjects WHERE subject_code = 'INT1332' LIMIT 1) AS id) s
WHERE s.id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.exams e WHERE e.file_url = 'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/main/%C4%90%E1%BB%80%20THI%2C%20KI%E1%BB%82M%20TRA%2C%20T%C3%80I%20LI%E1%BB%86U/%C4%90%E1%BB%81%20Ki%E1%BB%83m%20tra/LUY%E1%BB%86N%20T%E1%BA%ACP%20V%E1%BA%BC%20H%C3%8CNH%20B%E1%BA%B0NG%20S%E1%BB%90%20V%C3%80%20K%C3%9D%20T%E1%BB%B0%20-%20Ng%C3%A0y%2003.10.2025.docx');

