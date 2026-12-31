import { describe, expect, it } from 'vitest';
import {
  isPtitEmail,
  isSafeHttpOrLocalUrl,
  isValidAcademicYearSpan,
  fullNameSchema,
  studentIdSchema,
  strongPasswordSchema,
  otpTokenSchema,
  commentSchema,
  registerSchema,
  loginSchema,
  subjectSchema,
  createExamSchema,
} from '@/lib/validation';
import { validateUploadFile, signSessionToken, verifySessionToken } from '@/lib/security';

describe('Xác thực domain email PTIT & Validation schemas', () => {
  it('cho phép email @stu.ptit.edu.vn và @ptit.edu.vn', () => {
    expect(isPtitEmail('anhth.b22cn045@stu.ptit.edu.vn')).toBe(true);
    expect(isPtitEmail('ADMIN@PTIT.EDU.VN')).toBe(true);
  });

  it('từ chối email không thuộc tên miền PTIT', () => {
    expect(isPtitEmail('student@gmail.com')).toBe(false);
    expect(isPtitEmail('fake@stu.ptit.edu.vn.evil.com')).toBe(false);
    expect(isPtitEmail('user@outlook.com')).toBe(false);
    expect(isPtitEmail('ptit.edu.vn@yahoo.com')).toBe(false);
  });

  it('chặn schema đăng ký bằng email ngoài PTIT', () => {
    const res = registerSchema.safeParse({
      full_name: 'Nguyen Van A',
      student_id: 'B22DCCN001',
      email: 'nguyenvana@gmail.com',
      password: 'Password@123',
    });
    expect(res.success).toBe(false);
  });

  it('chặn schema đăng nhập bằng email ngoài PTIT', () => {
    const res = loginSchema.safeParse({
      email: 'hacker@evil.org',
      password: 'Password@123',
    });
    expect(res.success).toBe(false);
  });

  it('chấp nhận mã môn học PTIT hợp lệ và từ chối mã sai định dạng', () => {
    expect(
      subjectSchema.safeParse({
        subject_code: 'INT1340',
        name: 'Nhập môn Công nghệ phần mềm',
        faculty_id: '11111111-1111-4111-8111-111111111101',
        credits: 3,
      }).success
    ).toBe(true);

    expect(
      subjectSchema.safeParse({
        subject_code: '12345',
        name: 'Sai định dạng',
        faculty_id: '11111111-1111-4111-8111-111111111101',
        credits: 3,
      }).success
    ).toBe(false);
  });

  it('chặn URL nguy hiểm (javascript:, //evil)', () => {
    expect(isSafeHttpOrLocalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpOrLocalUrl('//evil.com/file.pdf')).toBe(false);
    expect(isSafeHttpOrLocalUrl('/api/exams/123/file')).toBe(true);
    expect(isSafeHttpOrLocalUrl('https://drive.google.com/file/d/abc/view')).toBe(true);

    expect(
      createExamSchema.safeParse({
        title: 'Đề thi hợp lệ nhưng URL xấu',
        subject_id: '22222222-2222-4222-8222-222222222201',
        academic_year: '2024-2025',
        semester: 'HK1',
        exam_type: 'Cuối kỳ',
        file_url: 'javascript:alert(1)',
        storage_provider: 'supabase',
      }).success
    ).toBe(false);
  });

  it('kiểm tra MIME/size file upload hợp lệ', () => {
    expect(validateUploadFile({ name: 'de-thi.pdf', type: 'application/pdf', size: 1024 }).valid).toBe(
      true
    );
    expect(validateUploadFile({ name: 'virus.exe', type: 'application/octet-stream', size: 1024 }).valid).toBe(
      false
    );
    expect(validateUploadFile({ name: 'huge.pdf', type: 'application/pdf', size: 30 * 1024 * 1024 }).valid).toBe(
      false
    );
  });

  it('ký và xác thực session token HMAC an toàn', () => {
    const token = signSessionToken({
      userId: 'u-1',
      email: 'sv@stu.ptit.edu.vn',
      role: 'student',
    });
    const payload = verifySessionToken(token);
    expect(payload?.email).toBe('sv@stu.ptit.edu.vn');
    expect(payload?.role).toBe('student');
    expect(verifySessionToken(`${token}tampered`)).toBeNull();
  });

  it('validate chặt mật khẩu mạnh, họ tên tiếng Việt, MSSV PTIT, OTP 6 số và năm học', () => {
    expect(fullNameSchema.safeParse('Trần Hoàng Anh').success).toBe(true);
    expect(fullNameSchema.safeParse('An123').success).toBe(false);
    expect(fullNameSchema.safeParse('Anh').success).toBe(false);

    expect(studentIdSchema.safeParse('B22DCCN045').success).toBe(true);
    expect(studentIdSchema.safeParse('GV0012').success).toBe(true);
    expect(studentIdSchema.safeParse('123456').success).toBe(false);

    expect(strongPasswordSchema.safeParse('Ptit@2026').success).toBe(true);
    expect(strongPasswordSchema.safeParse('password').success).toBe(false);
    expect(strongPasswordSchema.safeParse('Password123').success).toBe(false);

    expect(otpTokenSchema.safeParse('482910').success).toBe(true);
    expect(otpTokenSchema.safeParse('12ab56').success).toBe(false);
    expect(otpTokenSchema.safeParse('12345').success).toBe(false);

    expect(isValidAcademicYearSpan('2024-2025')).toBe(true);
    expect(isValidAcademicYearSpan('2024-2029')).toBe(false);
    expect(isValidAcademicYearSpan('2025-2024')).toBe(false);

    expect(commentSchema.safeParse({ content: 'aaaaaaaaaaaa' }).success).toBe(false);
    expect(commentSchema.safeParse({ content: 'Đề sát với chương trình học' }).success).toBe(true);
  });
});
