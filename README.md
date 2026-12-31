# PTIT Exam Hub

Nền tảng tổng hợp bộ đề ôn thi các môn học của **Học viện Công nghệ Bưu chính Viễn thông (PTIT)** — xây dựng bằng **Next.js (App Router)**, **TypeScript**, **Supabase (PostgreSQL + Auth + Storage)**, **Zod**, **Tailwind CSS** và **Vitest**, sẵn sàng triển khai lên **Vercel**.

---

## Tính năng nổi bật

- **Nhận diện thương hiệu PTIT:** Sử dụng font `Times New Roman` (fallback serif) trên toàn hệ thống, màu chủ đạo Đỏ PTIT (`#C8102E`) & Trắng (`#FFFFFF`), logo PTIT tại `public/ptit-logo.png`.
- **Chế độ Sáng / Tối (Light / Dark Mode):** Nút chuyển đổi rõ ràng trên thanh điều hướng, lưu trạng thái vào `localStorage`, thay đổi đồng bộ toàn bộ nền, card, viền và chữ bằng biến CSS tương phản cao.
- **Xác thực & Phân quyền (RBAC):**
  - Chỉ chấp nhận email **`@stu.ptit.edu.vn`** hoặc **`@ptit.edu.vn`** (hỗ trợ đăng ký/đăng nhập email + mật khẩu và Google OAuth giới hạn domain).
  - Mật khẩu mã hóa tự động qua Supabase Auth (và `bcryptjs` trong chế độ Demo cục bộ).
  - **Student:** Tra cứu, lọc, xem trước PDF, tải đề, lưu yêu thích, đóng góp đề thi (chờ duyệt), bình luận đánh giá độ chính xác.
  - **Admin:** CRUD khoa & môn học, duyệt/từ chối/xóa đề thi, quản lý tài khoản (khóa/mở khóa, cấp quyền), thống kê tổng quan và sử dụng **Auto-Indexer**.
- **Tìm kiếm nâng cao & Auto-Indexer:**
  - Lọc đa tầng: Khoa → Môn học (mã môn / tên môn) → Năm học → Học kỳ → Loại đề → Có đáp án.
  - Tự động gợi ý khi gõ mã môn hoặc tên môn (Full-Text Search PostgreSQL với chỉ mục GIN + `pg_trgm`).
  - **Auto-Indexer** cho phép Admin quét repository GitHub công khai hoặc thư mục Google Drive công khai, tự nhận diện mã môn PTIT và nhập sau khi Admin kiểm duyệt.
- **Xem trước PDF trực tuyến:** Trình xem PDF nhúng trực tiếp kèm tab chuyển đổi giữa Đề thi & Đáp án.

---

## Chạy nhanh ở chế độ Demo cục bộ (chưa cần Supabase)

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Khi chưa cấu hình biến môi trường Supabase, ứng dụng tự động kích hoạt chế độ Demo với dữ liệu mẫu chuẩn schema PostgreSQL.

**Tài khoản thử nghiệm Demo:**
- **Admin:** `admin@ptit.edu.vn` / `Admin@PTIT2026`
- **Sinh viên:** `anhth.b22cn045@stu.ptit.edu.vn` / `Student@PTIT2026`

---

## Hướng dẫn cấu hình Supabase (Production)

1. Tạo một project mới trên [Supabase](https://supabase.com/).
2. Mở **SQL Editor** và chạy lần lượt:
   - `supabase/migrations/001_schema.sql` (tạo 6 bảng chuẩn, khóa ngoại, GIN Full-Text Search index, hàm `is_admin()`, trigger kiểm tra domain PTIT, RLS policies và Storage bucket `ptit-exams`).
   - `supabase/seed.sql` (thêm dữ liệu khoa và môn học PTIT tiêu biểu).
3. Trong **Authentication → Providers**, bật Email (bật Confirm Email) và/hoặc Google OAuth (nếu dùng Google OAuth cho sinh viên PTIT).
4. Trong **Authentication → URL Configuration**, thêm:
   - Site URL: `https://<ten-mien-vercel>.vercel.app`
   - Redirect URL: `https://<ten-mien-vercel>.vercel.app/api/auth/callback`
5. Đăng ký tài khoản Admin bằng email `@ptit.edu.vn`, sau đó chạy SQL để cấp quyền Admin:
   ```sql
   UPDATE public.users SET role = 'admin' WHERE email = 'admin@ptit.edu.vn';
   ```

---

## Hướng dẫn triển khai lên Vercel

1. Đẩy mã nguồn lên GitHub/GitLab/Bitbucket.
2. Đăng nhập [Vercel](https://vercel.com/) → **Add New Project** → chọn repository.
3. Khai báo các biến môi trường theo mẫu `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET=ptit-exams`
   - `NEXT_PUBLIC_SITE_URL=https://<ten-mien>.vercel.app`
   - `NEXT_PUBLIC_ENABLE_DEMO_MODE=false`
   - `SESSION_SECRET=<chuoi-bi-mat-ngau-nhien>`
   - *(Tùy chọn)* `GOOGLE_DRIVE_API_KEY`, `GITHUB_TOKEN` (cho Auto-Indexer)
4. Nhấn **Deploy**. File `vercel.json` đã cấu hình sẵn region `sin1` (Singapore, gần Việt Nam) và security headers.

---

## Kiểm thử (Testing) & Build

```bash
npm run typecheck   # Kiểm tra TypeScript
npm run test        # Chạy unit & integration test (Vitest)
npm run build       # Build production Next.js
```

Các test case bao phủ:
- Chặn đăng ký/đăng nhập email ngoài `@stu.ptit.edu.vn` / `@ptit.edu.vn`.
- Chặn `student` truy cập route/API quản trị (`403 Forbidden`).
- Upload file đề thi, lưu metadata khớp `subject_id`, kiểm duyệt Admin và hiển thị đúng sau khi duyệt.
- Tìm kiếm & lọc đề thi theo mã môn chính xác.
- Chuyển đổi Light / Dark mode và lưu `localStorage`.
