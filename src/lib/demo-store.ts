import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import type {
  Comment,
  Exam,
  Faculty,
  Favorite,
  Subject,
  User,
} from '@/types/database';

export interface DemoUserRecord extends User {
  password_hash: string;
}

export interface DemoFileRecord {
  id: string;
  name: string;
  mimeType: string;
  data: Buffer;
}

export interface DemoDatabase {
  faculties: Faculty[];
  users: DemoUserRecord[];
  subjects: Subject[];
  exams: Exam[];
  favorites: Favorite[];
  comments: Comment[];
  files: Map<string, DemoFileRecord>;
}

const FACULTY_IDS = {
  CNTT: '11111111-1111-4111-8111-111111111101',
  ATTT: '11111111-1111-4111-8111-111111111102',
  DTVT: '11111111-1111-4111-8111-111111111103',
  QTKD: '11111111-1111-4111-8111-111111111104',
  CB: '11111111-1111-4111-8111-111111111105',
};

const USER_IDS = {
  ADMIN: '99999999-9999-4999-8999-999999999901',
  STUDENT_1: '99999999-9999-4999-8999-999999999902',
  STUDENT_2: '99999999-9999-4999-8999-999999999903',
};

const SUBJECT_IDS = {
  INT1340: '22222222-2222-4222-8222-222222222201',
  INT1306: '22222222-2222-4222-8222-222222222202',
  INT1313: '22222222-2222-4222-8222-222222222203',
  INT1332: '22222222-2222-4222-8222-222222222204',
  INT1434: '22222222-2222-4222-8222-222222222205',
  INT1336: '22222222-2222-4222-8222-222222222206',
  SEC1301: '22222222-2222-4222-8222-222222222207',
  ELE1309: '22222222-2222-4222-8222-222222222208',
  BAS1150: '22222222-2222-4222-8222-222222222209',
  BAS1203: '22222222-2222-4222-8222-222222222210',
  BAS1224: '22222222-2222-4222-8222-222222222211',
  BSA1221: '22222222-2222-4222-8222-222222222212',
};

function createInitialSeed(): DemoDatabase {
  const adminHash = bcrypt.hashSync('Admin@PTIT2026', 10);
  const studentHash = bcrypt.hashSync('Student@PTIT2026', 10);

  const faculties: Faculty[] = [
    { id: FACULTY_IDS.CNTT, name: 'Khoa Công nghệ Thông tin 1', code: 'CNTT' },
    { id: FACULTY_IDS.ATTT, name: 'Khoa An toàn Thông tin', code: 'ATTT' },
    { id: FACULTY_IDS.DTVT, name: 'Khoa Kỹ thuật Điện tử 1', code: 'DTVT' },
    { id: FACULTY_IDS.QTKD, name: 'Khoa Quản trị Kinh doanh 1', code: 'QTKD' },
    { id: FACULTY_IDS.CB, name: 'Khoa Cơ bản 1', code: 'CB' },
  ];

  const users: DemoUserRecord[] = [
    {
      id: USER_IDS.ADMIN,
      full_name: 'TS. Nguyễn Minh Quân',
      student_id: 'GV0012',
      email: 'admin@ptit.edu.vn',
      role: 'admin',
      faculty_id: FACULTY_IDS.CNTT,
      status: 'active',
      created_at: '2024-08-01T08:00:00.000Z',
      password_hash: adminHash,
    },
    {
      id: USER_IDS.STUDENT_1,
      full_name: 'Trần Hoàng Anh',
      student_id: 'B22DCCN045',
      email: 'anhth.b22cn045@stu.ptit.edu.vn',
      role: 'student',
      faculty_id: FACULTY_IDS.CNTT,
      status: 'active',
      created_at: '2024-09-10T09:15:00.000Z',
      password_hash: studentHash,
    },
    {
      id: USER_IDS.STUDENT_2,
      full_name: 'Lê Thu Hà',
      student_id: 'B22DCAT118',
      email: 'halt.b22at118@stu.ptit.edu.vn',
      role: 'student',
      faculty_id: FACULTY_IDS.ATTT,
      status: 'active',
      created_at: '2024-10-05T14:30:00.000Z',
      password_hash: studentHash,
    },
  ];

  const subjects: Subject[] = [
    { id: SUBJECT_IDS.INT1340, subject_code: 'INT1340', name: 'Nhập môn Công nghệ phần mềm', faculty_id: FACULTY_IDS.CNTT, credits: 3 },
    { id: SUBJECT_IDS.INT1306, subject_code: 'INT1306', name: 'Cấu trúc dữ liệu và giải thuật', faculty_id: FACULTY_IDS.CNTT, credits: 3 },
    { id: SUBJECT_IDS.INT1313, subject_code: 'INT1313', name: 'Cơ sở dữ liệu', faculty_id: FACULTY_IDS.CNTT, credits: 3 },
    { id: SUBJECT_IDS.INT1332, subject_code: 'INT1332', name: 'Lập trình hướng đối tượng', faculty_id: FACULTY_IDS.CNTT, credits: 3 },
    { id: SUBJECT_IDS.INT1434, subject_code: 'INT1434', name: 'Lập trình Web', faculty_id: FACULTY_IDS.CNTT, credits: 3 },
    { id: SUBJECT_IDS.INT1336, subject_code: 'INT1336', name: 'Mạng máy tính', faculty_id: FACULTY_IDS.ATTT, credits: 3 },
    { id: SUBJECT_IDS.SEC1301, subject_code: 'SEC1301', name: 'Cơ sở an toàn thông tin', faculty_id: FACULTY_IDS.ATTT, credits: 3 },
    { id: SUBJECT_IDS.ELE1309, subject_code: 'ELE1309', name: 'Lý thuyết mạch', faculty_id: FACULTY_IDS.DTVT, credits: 3 },
    { id: SUBJECT_IDS.BAS1150, subject_code: 'BAS1150', name: 'Triết học Mác - Lênin', faculty_id: FACULTY_IDS.CB, credits: 3 },
    { id: SUBJECT_IDS.BAS1203, subject_code: 'BAS1203', name: 'Giải tích 1', faculty_id: FACULTY_IDS.CB, credits: 3 },
    { id: SUBJECT_IDS.BAS1224, subject_code: 'BAS1224', name: 'Vật lý 1 và thí nghiệm', faculty_id: FACULTY_IDS.CB, credits: 4 },
    { id: SUBJECT_IDS.BSA1221, subject_code: 'BSA1221', name: 'Nguyên lý kế toán', faculty_id: FACULTY_IDS.QTKD, credits: 3 },
  ];

  const makeExam = (
    id: string,
    title: string,
    subject_id: string,
    academic_year: string,
    semester: Exam['semester'],
    exam_type: Exam['exam_type'],
    hasAnswer: boolean,
    uploaded_by: string,
    approval_status: Exam['approval_status'],
    download_count: number,
    created_at: string,
    storage_provider: Exam['storage_provider'] = 'supabase'
  ): Exam => ({
    id,
    title,
    subject_id,
    academic_year,
    semester,
    exam_type,
    file_url: `/api/exams/${id}/file`,
    storage_provider,
    answer_file_url: hasAnswer ? `/api/exams/${id}/file?type=answer` : null,
    uploaded_by,
    approval_status,
    download_count,
    created_at,
  });

  const exams: Exam[] = [
    makeExam(
      '33333333-3333-4333-8333-333333333301',
      'Đề thi Cuối kỳ Nhập môn Công nghệ phần mềm - Đề số 01',
      SUBJECT_IDS.INT1340,
      '2024-2025',
      'HK1',
      'Cuối kỳ',
      true,
      USER_IDS.ADMIN,
      'approved',
      428,
      '2025-01-12T08:00:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333302',
      'Đề thi Giữa kỳ Cấu trúc dữ liệu và giải thuật - Ca 2',
      SUBJECT_IDS.INT1306,
      '2024-2025',
      'HK1',
      'Giữa kỳ',
      true,
      USER_IDS.STUDENT_1,
      'approved',
      612,
      '2024-11-20T10:30:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333303',
      'Đề thi Cuối kỳ Cơ sở dữ liệu - Thiết kế ERD & SQL',
      SUBJECT_IDS.INT1313,
      '2023-2024',
      'HK2',
      'Cuối kỳ',
      true,
      USER_IDS.ADMIN,
      'approved',
      534,
      '2024-06-18T07:45:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333304',
      'Đề cương ôn tập Triết học Mác - Lênin (Hệ chính quy)',
      SUBJECT_IDS.BAS1150,
      '2024-2025',
      'HK1',
      'Đề cương',
      true,
      USER_IDS.STUDENT_2,
      'approved',
      891,
      '2024-12-03T09:00:00.000Z',
      'gdrive'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333305',
      'Đề thi Cuối kỳ Lập trình hướng đối tượng (Java/C++)',
      SUBJECT_IDS.INT1332,
      '2023-2024',
      'HK1',
      'Cuối kỳ',
      false,
      USER_IDS.STUDENT_1,
      'approved',
      305,
      '2024-01-25T13:15:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333306',
      'Đề thi Cuối kỳ Mạng máy tính - Đề chẵn (Mã 02)',
      SUBJECT_IDS.INT1336,
      '2024-2025',
      'HK2',
      'Cuối kỳ',
      true,
      USER_IDS.STUDENT_2,
      'approved',
      274,
      '2025-06-10T11:20:00.000Z',
      'github'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333307',
      'Đề thi Cuối kỳ Giải tích 1 - Kíp sáng',
      SUBJECT_IDS.BAS1203,
      '2023-2024',
      'HK1',
      'Cuối kỳ',
      true,
      USER_IDS.ADMIN,
      'approved',
      749,
      '2024-01-10T06:50:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333308',
      'Đề cương ôn thi Cơ sở an toàn thông tin - Tổng hợp',
      SUBJECT_IDS.SEC1301,
      '2024-2025',
      'HK1',
      'Đề cương',
      false,
      USER_IDS.STUDENT_2,
      'approved',
      198,
      '2024-12-22T15:40:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333309',
      'Đề thi Cuối kỳ Lý thuyết mạch - Đề 03',
      SUBJECT_IDS.ELE1309,
      '2022-2023',
      'HK2',
      'Cuối kỳ',
      false,
      USER_IDS.ADMIN,
      'approved',
      163,
      '2023-06-28T08:30:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333310',
      'Đề thi Cuối kỳ Nguyên lý kế toán - Đề tham khảo',
      SUBJECT_IDS.BSA1221,
      '2023-2024',
      'HK2',
      'Cuối kỳ',
      true,
      USER_IDS.ADMIN,
      'approved',
      217,
      '2024-06-15T09:10:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333311',
      'Đề thi Giữa kỳ Lập trình Web - REST API & React',
      SUBJECT_IDS.INT1434,
      '2025-2026',
      'HK1',
      'Giữa kỳ',
      true,
      USER_IDS.STUDENT_1,
      'pending',
      0,
      '2025-11-18T16:05:00.000Z'
    ),
    makeExam(
      '33333333-3333-4333-8333-333333333312',
      'Đề thi Cuối kỳ Vật lý 1 và thí nghiệm - Ca chiều',
      SUBJECT_IDS.BAS1224,
      '2024-2025',
      'HK2',
      'Cuối kỳ',
      false,
      USER_IDS.STUDENT_2,
      'pending',
      0,
      '2025-06-25T10:00:00.000Z'
    ),
  ];

  const favorites: Favorite[] = [
    { user_id: USER_IDS.STUDENT_1, exam_id: '33333333-3333-4333-8333-333333333301', created_at: '2025-01-15T10:00:00.000Z' },
    { user_id: USER_IDS.STUDENT_1, exam_id: '33333333-3333-4333-8333-333333333304', created_at: '2025-01-16T10:00:00.000Z' },
  ];

  const comments: Comment[] = [
    {
      id: '44444444-4444-4444-8444-444444444401',
      exam_id: '33333333-3333-4333-8333-333333333301',
      user_id: USER_IDS.STUDENT_1,
      content: 'Đề sát với cấu trúc thi cuối kỳ K22, phần biểu đồ tuần tự và test case rất hữu ích.',
      created_at: '2025-01-14T12:00:00.000Z',
    },
    {
      id: '44444444-4444-4444-8444-444444444402',
      exam_id: '33333333-3333-4333-8333-333333333301',
      user_id: USER_IDS.STUDENT_2,
      content: 'Đáp án câu 2 giải rất chi tiết, cảm ơn Admin đã kiểm duyệt sớm!',
      created_at: '2025-01-15T08:45:00.000Z',
    },
    {
      id: '44444444-4444-4444-8444-444444444403',
      exam_id: '33333333-3333-4333-8333-333333333304',
      user_id: USER_IDS.STUDENT_1,
      content: 'Đề cương đầy đủ các câu hỏi trọng tâm chương 1 đến chương 3.',
      created_at: '2024-12-10T20:10:00.000Z',
    },
  ];

  return {
    faculties,
    users,
    subjects,
    exams,
    favorites,
    comments,
    files: new Map<string, DemoFileRecord>(),
  };
}

const globalForDemo = globalThis as unknown as {
  __ptitExamHubDemoDb?: DemoDatabase;
};

export function getDemoDb(): DemoDatabase {
  if (!globalForDemo.__ptitExamHubDemoDb) {
    globalForDemo.__ptitExamHubDemoDb = createInitialSeed();
  }
  return globalForDemo.__ptitExamHubDemoDb;
}

export function resetDemoDb(): DemoDatabase {
  globalForDemo.__ptitExamHubDemoDb = createInitialSeed();
  return globalForDemo.__ptitExamHubDemoDb;
}

export function newUuid(): string {
  return crypto.randomUUID();
}
