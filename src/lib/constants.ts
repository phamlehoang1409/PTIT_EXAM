import type { ExamType, Semester, StorageProvider } from '@/types/database';

export const APP_NAME = 'PTIT Exam Hub';
export const APP_SHORT_NAME = 'PTIT Exam Hub';
export const INSTITUTE_NAME = 'Học viện Công nghệ Bưu chính Viễn thông';

export const DEFAULT_ALLOWED_EMAIL_DOMAINS = ['stu.ptit.edu.vn', 'ptit.edu.vn'] as const;

export const EXAM_TYPES: readonly ExamType[] = ['Giữa kỳ', 'Cuối kỳ', 'Đề cương'];
export const SEMESTERS: readonly Semester[] = ['HK1', 'HK2', 'HK3'];
export const STORAGE_PROVIDERS: readonly StorageProvider[] = ['supabase', 'cloudinary', 'gdrive', 'github'];

export const ACADEMIC_YEARS = [
  '2025-2026',
  '2024-2025',
  '2023-2024',
  '2022-2023',
  '2021-2022',
  '2020-2021',
] as const;

export const STORAGE_PROVIDER_LABELS: Record<StorageProvider, string> = {
  supabase: 'Supabase Storage',
  cloudinary: 'Cloudinary',
  gdrive: 'Google Drive',
  github: 'GitHub Repository',
};

export const APPROVAL_STATUS_LABELS = {
  pending: 'Chờ duyệt',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
} as const;

export const MAX_UPLOAD_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

export const ALLOWED_UPLOAD_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'image/png',
  'image/jpeg',
  'image/webp',
] as const;

export const SESSION_COOKIE_NAME = 'ptit_exam_hub_session';
export const THEME_STORAGE_KEY = 'ptit-exam-hub-theme';
