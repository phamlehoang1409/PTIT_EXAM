export type UserRole = 'admin' | 'student';
export type UserStatus = 'active' | 'locked';
export type ExamType = 'Giữa kỳ' | 'Cuối kỳ' | 'Đề cương';
export type Semester = 'HK1' | 'HK2' | 'HK3';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export type StorageProvider = 'supabase' | 'cloudinary' | 'gdrive' | 'github';

export interface Faculty {
  id: string;
  name: string;
  code: string;
}

export interface User {
  id: string;
  full_name: string;
  student_id: string | null;
  email: string;
  role: UserRole;
  faculty_id: string | null;
  status: UserStatus;
  created_at: string;
  avatar_url?: string | null;
}

export interface UserWithFaculty extends User {
  faculty: Faculty | null;
}

export interface Subject {
  id: string;
  subject_code: string;
  name: string;
  faculty_id: string;
  credits: number;
}

export interface SubjectWithFaculty extends Subject {
  faculty: Faculty | null;
  exam_count?: number;
}

export interface Exam {
  id: string;
  title: string;
  subject_id: string;
  academic_year: string;
  semester: Semester;
  exam_type: ExamType;
  file_url: string;
  storage_provider: StorageProvider;
  answer_file_url: string | null;
  uploaded_by: string;
  approval_status: ApprovalStatus;
  download_count: number;
  created_at: string;
}

export interface ExamWithDetails extends Exam {
  subject: SubjectWithFaculty | null;
  uploader: Pick<User, 'id' | 'full_name' | 'student_id' | 'email' | 'role'> | null;
  is_favorited?: boolean;
  comments_count?: number;
}

export interface Favorite {
  user_id: string;
  exam_id: string;
  created_at: string;
}

export interface Comment {
  id: string;
  exam_id: string;
  user_id: string;
  content: string;
  created_at: string;
}

export interface CommentWithUser extends Comment {
  user: Pick<User, 'id' | 'full_name' | 'student_id' | 'role'> | null;
}

export interface ExamFilterParams {
  q?: string;
  faculty_id?: string;
  subject_id?: string;
  subject_code?: string;
  academic_year?: string;
  semester?: Semester | '';
  exam_type?: ExamType | '';
  has_answer?: 'true' | 'false' | '';
  approval_status?: ApprovalStatus | 'all' | '';
  page?: number;
  limit?: number;
  sort?: 'newest' | 'popular' | 'oldest';
  favorites_only?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DashboardStats {
  totalExams: number;
  approvedExams: number;
  pendingExams: number;
  rejectedExams: number;
  totalSubjects: number;
  totalFaculties: number;
  totalUsers: number;
  totalDownloads: number;
  examsByFaculty: Array<{ faculty_code: string; faculty_name: string; count: number; downloads: number }>;
  examsByType: Array<{ exam_type: ExamType; count: number }>;
  topSubjects: Array<{ subject_code: string; name: string; exam_count: number; download_count: number }>;
  recentPendingExams: ExamWithDetails[];
}

export interface AutoIndexCandidate {
  temp_id: string;
  title: string;
  detected_subject_code: string | null;
  detected_subject_name: string | null;
  matched_subject_id: string | null;
  academic_year: string;
  semester: Semester;
  exam_type: ExamType;
  file_url: string;
  storage_provider: StorageProvider;
  source_path: string;
}
