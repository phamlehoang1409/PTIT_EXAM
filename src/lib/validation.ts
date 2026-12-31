import { z } from 'zod';
import { getAllowedEmailDomains } from './env';
import { EXAM_TYPES, SEMESTERS, STORAGE_PROVIDERS } from './constants';

export function isPtitEmail(email: string, allowedDomains?: string[]): boolean {
  const normalized = email.trim().toLowerCase();
  const atIdx = normalized.lastIndexOf('@');
  if (atIdx <= 0 || atIdx === normalized.length - 1) return false;
  const domain = normalized.slice(atIdx + 1);
  const domains = (allowedDomains ?? getAllowedEmailDomains()).map((d) => d.toLowerCase());
  return domains.includes(domain);
}

export function isSafeHttpOrLocalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const ptitEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email('Email không đúng định dạng.')
  .refine((val) => isPtitEmail(val), {
    message: 'Chỉ chấp nhận email sinh viên/giảng viên PTIT (@stu.ptit.edu.vn hoặc @ptit.edu.vn).',
  });

export const safeUrlSchema = z
  .string()
  .trim()
  .min(1, 'Đường dẫn file không được để trống.')
  .refine(isSafeHttpOrLocalUrl, {
    message: 'Đường dẫn phải sử dụng giao thức https://, http:// hoặc đường dẫn nội bộ hợp lệ.',
  });

export const registerSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Họ và tên phải có ít nhất 2 ký tự.')
    .max(100, 'Họ và tên tối đa 100 ký tự.'),
  student_id: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{6,15}$/, 'Mã sinh viên không hợp lệ (VD: B21DCCN001).')
    .optional()
    .or(z.literal('')),
  email: ptitEmailSchema,
  password: z
    .string()
    .min(8, 'Mật khẩu phải có ít nhất 8 ký tự.')
    .max(128, 'Mật khẩu tối đa 128 ký tự.'),
  faculty_id: z.string().uuid('Khoa không hợp lệ.').optional().or(z.literal('')),
});

export const loginSchema = z.object({
  email: ptitEmailSchema,
  password: z.string().min(1, 'Vui lòng nhập mật khẩu.'),
});

export const facultySchema = z.object({
  name: z.string().trim().min(3, 'Tên khoa phải có ít nhất 3 ký tự.').max(150),
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{2,20}$/, 'Mã khoa chỉ gồm chữ in hoa và số (2-20 ký tự).'),
});

export const subjectSchema = z.object({
  subject_code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2,5}[0-9]{3,5}$/, 'Mã môn học không đúng định dạng PTIT (VD: INT1340, BAS1150).'),
  name: z.string().trim().min(2, 'Tên môn học phải có ít nhất 2 ký tự.').max(200),
  faculty_id: z.string().uuid('Vui lòng chọn khoa hợp lệ.'),
  credits: z.coerce.number().int().min(1, 'Số tín chỉ từ 1 đến 10.').max(10, 'Số tín chỉ từ 1 đến 10.'),
});

export const createExamSchema = z.object({
  title: z.string().trim().min(5, 'Tiêu đề đề thi phải có ít nhất 5 ký tự.').max(250),
  subject_id: z.string().uuid('Vui lòng chọn môn học hợp lệ.'),
  academic_year: z
    .string()
    .trim()
    .regex(/^[0-9]{4}-[0-9]{4}$/, 'Năm học phải theo định dạng YYYY-YYYY (VD: 2024-2025).'),
  semester: z.enum(SEMESTERS as [string, ...string[]], {
    errorMap: () => ({ message: 'Học kỳ phải là HK1, HK2 hoặc HK3.' }),
  }),
  exam_type: z.enum(EXAM_TYPES as [string, ...string[]], {
    errorMap: () => ({ message: 'Loại đề phải là Giữa kỳ, Cuối kỳ hoặc Đề cương.' }),
  }),
  file_url: safeUrlSchema,
  storage_provider: z.enum(STORAGE_PROVIDERS as [string, ...string[]]).default('supabase'),
  answer_file_url: safeUrlSchema.optional().nullable().or(z.literal('')),
});

export const updateExamSchema = createExamSchema.partial().extend({
  approval_status: z.enum(['pending', 'approved', 'rejected']).optional(),
});

export const examApprovalSchema = z.object({
  approval_status: z.enum(['pending', 'approved', 'rejected'], {
    errorMap: () => ({ message: 'Trạng thái duyệt không hợp lệ.' }),
  }),
});

export const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(2, 'Nội dung bình luận tối thiểu 2 ký tự.')
    .max(2000, 'Nội dung bình luận tối đa 2000 ký tự.'),
});

export const updateUserAdminSchema = z.object({
  role: z.enum(['admin', 'student']).optional(),
  status: z.enum(['active', 'locked']).optional(),
  faculty_id: z.string().uuid().nullable().optional(),
  full_name: z.string().trim().min(2).max(100).optional(),
});

export const autoIndexRequestSchema = z.object({
  source_url: z
    .string()
    .trim()
    .url('URL nguồn không hợp lệ.')
    .refine(
      (val) => {
        try {
          const u = new URL(val);
          return (
            u.protocol === 'https:' &&
            (u.hostname.includes('github.com') ||
              u.hostname.includes('drive.google.com') ||
              u.hostname.includes('docs.google.com'))
          );
        } catch {
          return false;
        }
      },
      { message: 'Auto-Indexer chỉ hỗ trợ nguồn công khai từ GitHub hoặc Google Drive.' }
    ),
  action: z.enum(['scan', 'import']).default('scan'),
  selected_items: z
    .array(
      z.object({
        title: z.string().trim().min(3),
        subject_id: z.string().uuid(),
        academic_year: z.string().regex(/^[0-9]{4}-[0-9]{4}$/),
        semester: z.enum(SEMESTERS as [string, ...string[]]),
        exam_type: z.enum(EXAM_TYPES as [string, ...string[]]),
        file_url: safeUrlSchema,
        storage_provider: z.enum(['gdrive', 'github']),
      })
    )
    .optional(),
});

export const examQuerySchema = z.object({
  q: z.string().trim().max(120).optional().default(''),
  faculty_id: z.string().uuid().optional().or(z.literal('')),
  subject_id: z.string().uuid().optional().or(z.literal('')),
  subject_code: z.string().trim().toUpperCase().max(20).optional().default(''),
  academic_year: z.string().trim().max(20).optional().default(''),
  semester: z.enum(['', ...SEMESTERS] as [string, ...string[]]).optional().default(''),
  exam_type: z.enum(['', ...EXAM_TYPES] as [string, ...string[]]).optional().default(''),
  has_answer: z.enum(['', 'true', 'false']).optional().default(''),
  approval_status: z.enum(['', 'all', 'pending', 'approved', 'rejected']).optional().default(''),
  favorites_only: z.enum(['', 'true', 'false']).optional().default(''),
  sort: z.enum(['newest', 'popular', 'oldest']).optional().default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateExamInput = z.infer<typeof createExamSchema>;
export type UpdateExamInput = z.infer<typeof updateExamSchema>;
export type SubjectInput = z.infer<typeof subjectSchema>;
export type FacultyInput = z.infer<typeof facultySchema>;
