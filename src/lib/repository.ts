import { hasSupabaseServiceRoleKey, isSupabaseConfigured } from './env';
import { getDemoDb, newUuid } from './demo-store';
import { createSupabasePublicClient, getSupabaseDataClient } from './supabase/server';
import type {
  ApprovalStatus,
  CommentWithUser,
  DashboardStats,
  Exam,
  ExamFilterParams,
  ExamType,
  ExamWithDetails,
  Faculty,
  PaginatedResponse,
  Semester,
  StorageProvider,
  Subject,
  SubjectWithFaculty,
  User,
  UserRole,
  UserStatus,
  UserWithFaculty,
} from '@/types/database';

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function hydrateDemoExam(exam: Exam, viewerId?: string | null): ExamWithDetails {
  const db = getDemoDb();
  const subject = db.subjects.find((s) => s.id === exam.subject_id) ?? null;
  const faculty = subject ? db.faculties.find((f) => f.id === subject.faculty_id) ?? null : null;
  const uploaderRaw = db.users.find((u) => u.id === exam.uploaded_by) ?? null;
  const isFavorited = viewerId
    ? db.favorites.some((f) => f.user_id === viewerId && f.exam_id === exam.id)
    : false;
  const commentsCount = db.comments.filter((c) => c.exam_id === exam.id).length;

  return {
    ...exam,
    subject: subject ? { ...subject, faculty } : null,
    uploader: uploaderRaw
      ? {
          id: uploaderRaw.id,
          full_name: uploaderRaw.full_name,
          student_id: uploaderRaw.student_id,
          email: uploaderRaw.email,
          role: uploaderRaw.role,
        }
      : null,
    is_favorited: isFavorited,
    comments_count: commentsCount,
  };
}

// ============================================================
// FACULTIES
// ============================================================
export async function listFaculties(): Promise<Faculty[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from('faculties')
      .select('id, name, code')
      .order('code', { ascending: true });
    if (error) throw error;
    return (data ?? []) as Faculty[];
  }
  return [...getDemoDb().faculties].sort((a, b) => a.code.localeCompare(b.code));
}

export async function createFaculty(input: { name: string; code: string }): Promise<Faculty> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('faculties')
      .insert({ name: input.name, code: input.code.toUpperCase() })
      .select('id, name, code')
      .single();
    if (error) throw error;
    return data as Faculty;
  }
  const db = getDemoDb();
  const exists = db.faculties.some(
    (f) => f.code.toUpperCase() === input.code.toUpperCase() || f.name.toLowerCase() === input.name.toLowerCase()
  );
  if (exists) {
    throw new Error('Mã khoa hoặc tên khoa đã tồn tại.');
  }
  const created: Faculty = { id: newUuid(), name: input.name, code: input.code.toUpperCase() };
  db.faculties.push(created);
  return created;
}

// ============================================================
// SUBJECTS
// ============================================================
export async function listSubjects(params?: { faculty_id?: string; q?: string }): Promise<SubjectWithFaculty[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabasePublicClient();
    let query = supabase
      .from('subjects')
      .select('id, subject_code, name, faculty_id, credits, faculties(id, name, code)')
      .order('subject_code', { ascending: true });

    if (params?.faculty_id) query = query.eq('faculty_id', params.faculty_id);
    if (params?.q && params.q.trim()) {
      const term = params.q.trim();
      query = query.or(`subject_code.ilike.%${term}%,name.ilike.%${term}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    const { data: counts } = await supabase
      .from('exams')
      .select('subject_id')
      .eq('approval_status', 'approved');
    const countMap = new Map<string, number>();
    (counts ?? []).forEach((row: { subject_id: string }) => {
      countMap.set(row.subject_id, (countMap.get(row.subject_id) ?? 0) + 1);
    });

    return (data ?? []).map((row) => ({
      id: row.id as string,
      subject_code: row.subject_code as string,
      name: row.name as string,
      faculty_id: row.faculty_id as string,
      credits: row.credits as number,
      faculty: (Array.isArray(row.faculties) ? row.faculties[0] : row.faculties) as Faculty | null,
      exam_count: countMap.get(row.id as string) ?? 0,
    }));
  }

  const db = getDemoDb();
  const normalizedQ = params?.q ? normalizeSearch(params.q) : '';
  return db.subjects
    .filter((s) => {
      if (params?.faculty_id && s.faculty_id !== params.faculty_id) return false;
      if (normalizedQ) {
        const hay = normalizeSearch(`${s.subject_code} ${s.name}`);
        return hay.includes(normalizedQ);
      }
      return true;
    })
    .map((s) => ({
      ...s,
      faculty: db.faculties.find((f) => f.id === s.faculty_id) ?? null,
      exam_count: db.exams.filter((e) => e.subject_id === s.id && e.approval_status === 'approved').length,
    }))
    .sort((a, b) => a.subject_code.localeCompare(b.subject_code));
}

export async function createSubject(input: {
  subject_code: string;
  name: string;
  faculty_id: string;
  credits: number;
}): Promise<SubjectWithFaculty> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('subjects')
      .insert({
        subject_code: input.subject_code.toUpperCase(),
        name: input.name,
        faculty_id: input.faculty_id,
        credits: input.credits,
      })
      .select('id, subject_code, name, faculty_id, credits, faculties(id, name, code)')
      .single();
    if (error) throw error;
    return {
      id: data.id,
      subject_code: data.subject_code,
      name: data.name,
      faculty_id: data.faculty_id,
      credits: data.credits,
      faculty: (Array.isArray(data.faculties) ? data.faculties[0] : data.faculties) as Faculty | null,
      exam_count: 0,
    };
  }

  const db = getDemoDb();
  const faculty = db.faculties.find((f) => f.id === input.faculty_id);
  if (!faculty) throw new Error('Khoa không tồn tại.');
  if (db.subjects.some((s) => s.subject_code.toUpperCase() === input.subject_code.toUpperCase())) {
    throw new Error('Mã môn học đã tồn tại trong hệ thống.');
  }
  const created: Subject = {
    id: newUuid(),
    subject_code: input.subject_code.toUpperCase(),
    name: input.name,
    faculty_id: input.faculty_id,
    credits: input.credits,
  };
  db.subjects.push(created);
  return { ...created, faculty, exam_count: 0 };
}

export async function updateSubject(
  id: string,
  input: Partial<{ subject_code: string; name: string; faculty_id: string; credits: number }>
): Promise<SubjectWithFaculty | null> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('subjects')
      .update({
        ...(input.subject_code ? { subject_code: input.subject_code.toUpperCase() } : {}),
        ...(input.name ? { name: input.name } : {}),
        ...(input.faculty_id ? { faculty_id: input.faculty_id } : {}),
        ...(input.credits !== undefined ? { credits: input.credits } : {}),
      })
      .eq('id', id)
      .select('id, subject_code, name, faculty_id, credits, faculties(id, name, code)')
      .single();
    if (error || !data) return null;
    return {
      id: data.id,
      subject_code: data.subject_code,
      name: data.name,
      faculty_id: data.faculty_id,
      credits: data.credits,
      faculty: (Array.isArray(data.faculties) ? data.faculties[0] : data.faculties) as Faculty | null,
    };
  }

  const db = getDemoDb();
  const idx = db.subjects.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  const current = db.subjects[idx];
  const updated: Subject = {
    ...current,
    ...(input.subject_code ? { subject_code: input.subject_code.toUpperCase() } : {}),
    ...(input.name ? { name: input.name } : {}),
    ...(input.faculty_id ? { faculty_id: input.faculty_id } : {}),
    ...(input.credits !== undefined ? { credits: input.credits } : {}),
  };
  db.subjects[idx] = updated;
  return {
    ...updated,
    faculty: db.faculties.find((f) => f.id === updated.faculty_id) ?? null,
    exam_count: db.exams.filter((e) => e.subject_id === updated.id && e.approval_status === 'approved').length,
  };
}

export async function deleteSubject(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { error } = await supabase.from('subjects').delete().eq('id', id);
    return !error;
  }
  const db = getDemoDb();
  const idx = db.subjects.findIndex((s) => s.id === id);
  if (idx === -1) return false;
  db.subjects.splice(idx, 1);
  return true;
}

// ============================================================
// EXAMS
// ============================================================
export async function listExams(
  filters: ExamFilterParams,
  viewer?: User | null
): Promise<PaginatedResponse<ExamWithDetails>> {
  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.min(100, Math.max(1, filters.limit ?? 12));
  const isAdmin = viewer?.role === 'admin';

  if (isSupabaseConfigured()) {
    const supabase =
      viewer || hasSupabaseServiceRoleKey()
        ? await getSupabaseDataClient()
        : createSupabasePublicClient();
    const canJoinUsers = hasSupabaseServiceRoleKey();
    const selectClause = canJoinUsers
      ? 'id, title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, answer_file_url, uploaded_by, approval_status, download_count, created_at, subjects!inner(id, subject_code, name, faculty_id, credits, faculties(id, name, code)), users(id, full_name, student_id, email, role)'
      : 'id, title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, answer_file_url, uploaded_by, approval_status, download_count, created_at, subjects!inner(id, subject_code, name, faculty_id, credits, faculties(id, name, code))';
    let query = supabase
      .from('exams')
      .select(selectClause, { count: 'exact' });

    // RBAC visibility
    if (isAdmin) {
      if (filters.approval_status && filters.approval_status !== 'all') {
        query = query.eq('approval_status', filters.approval_status);
      }
    } else if (viewer) {
      if (filters.approval_status === 'pending' || filters.approval_status === 'rejected') {
        query = query.eq('uploaded_by', viewer.id).eq('approval_status', filters.approval_status);
      } else {
        query = query.eq('approval_status', 'approved');
      }
    } else {
      query = query.eq('approval_status', 'approved');
    }

    if (filters.subject_id) query = query.eq('subject_id', filters.subject_id);
    if (filters.faculty_id) query = query.eq('subjects.faculty_id', filters.faculty_id);
    if (filters.subject_code) query = query.ilike('subjects.subject_code', `%${filters.subject_code}%`);
    if (filters.academic_year) query = query.eq('academic_year', filters.academic_year);
    if (filters.semester) query = query.eq('semester', filters.semester);
    if (filters.exam_type) query = query.eq('exam_type', filters.exam_type);
    if (filters.has_answer === 'true') query = query.not('answer_file_url', 'is', null);
    if (filters.has_answer === 'false') query = query.is('answer_file_url', null);

    if (filters.favorites_only && viewer) {
      const { data: favRows } = await supabase
        .from('favorites')
        .select('exam_id')
        .eq('user_id', viewer.id);
      const favIds = (favRows ?? []).map((f: { exam_id: string }) => f.exam_id);
      if (favIds.length === 0) {
        return { data: [], total: 0, page, limit, totalPages: 1 };
      }
      query = query.in('id', favIds);
    }

    if (filters.q && filters.q.trim()) {
      const term = filters.q.trim();
      const { data: matchingSubjects } = await supabase
        .from('subjects')
        .select('id')
        .or(`subject_code.ilike.%${term}%,name.ilike.%${term}%`);
      const matchedIds = (matchingSubjects ?? []).map((s: { id: string }) => s.id);
      if (matchedIds.length > 0) {
        query = query.or(`title.ilike.%${term}%,subject_id.in.(${matchedIds.join(',')})`);
      } else {
        query = query.ilike('title', `%${term}%`);
      }
    }

    if (filters.sort === 'popular') {
      query = query.order('download_count', { ascending: false });
    } else if (filters.sort === 'oldest') {
      query = query.order('created_at', { ascending: true });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;
    const { data, error, count } = await query.range(from, to);
    if (error) throw error;

    const favSet = new Set<string>();
    if (viewer) {
      const { data: favs } = await supabase.from('favorites').select('exam_id').eq('user_id', viewer.id);
      (favs ?? []).forEach((f: { exam_id: string }) => favSet.add(f.exam_id));
    }

    const items: ExamWithDetails[] = ((data ?? []) as unknown as Array<Record<string, unknown>>).map((row) => {
      const subj = (Array.isArray(row.subjects) ? row.subjects[0] : row.subjects) as
        | (Subject & { faculties?: Faculty | Faculty[] | null })
        | null;
      const faculty = subj
        ? ((Array.isArray(subj.faculties) ? subj.faculties[0] : subj.faculties) ?? null)
        : null;
      const uploader = (Array.isArray(row.users) ? row.users[0] : row.users) as ExamWithDetails['uploader'];
      return {
        id: row.id as string,
        title: row.title as string,
        subject_id: row.subject_id as string,
        academic_year: row.academic_year as string,
        semester: row.semester as Semester,
        exam_type: row.exam_type as ExamType,
        file_url: row.file_url as string,
        storage_provider: row.storage_provider as StorageProvider,
        answer_file_url: (row.answer_file_url as string | null) ?? null,
        uploaded_by: row.uploaded_by as string,
        approval_status: row.approval_status as ApprovalStatus,
        download_count: row.download_count as number,
        created_at: row.created_at as string,
        subject: subj
          ? {
              id: subj.id,
              subject_code: subj.subject_code,
              name: subj.name,
              faculty_id: subj.faculty_id,
              credits: subj.credits,
              faculty,
            }
          : null,
        uploader,
        is_favorited: favSet.has(row.id as string),
      };
    });

    const total = count ?? items.length;
    return {
      data: items,
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  // Demo mode
  const db = getDemoDb();
  const qNorm = filters.q ? normalizeSearch(filters.q) : '';
  const codeNorm = filters.subject_code ? normalizeSearch(filters.subject_code) : '';

  const filtered = db.exams
    .map((e) => hydrateDemoExam(e, viewer?.id))
    .filter((exam) => {
      if (isAdmin) {
        if (filters.approval_status && filters.approval_status !== 'all') {
          if (exam.approval_status !== filters.approval_status) return false;
        }
      } else if (viewer) {
        if (filters.approval_status === 'pending' || filters.approval_status === 'rejected') {
          if (exam.uploaded_by !== viewer.id || exam.approval_status !== filters.approval_status) return false;
        } else if (filters.approval_status === 'all') {
          if (exam.approval_status !== 'approved' && exam.uploaded_by !== viewer.id) return false;
        } else {
          if (exam.approval_status !== 'approved') return false;
        }
      } else {
        if (exam.approval_status !== 'approved') return false;
      }

      if (filters.faculty_id && exam.subject?.faculty_id !== filters.faculty_id) return false;
      if (filters.subject_id && exam.subject_id !== filters.subject_id) return false;
      if (codeNorm && !normalizeSearch(exam.subject?.subject_code ?? '').includes(codeNorm)) return false;
      if (filters.academic_year && exam.academic_year !== filters.academic_year) return false;
      if (filters.semester && exam.semester !== filters.semester) return false;
      if (filters.exam_type && exam.exam_type !== filters.exam_type) return false;
      if (filters.has_answer === 'true' && !exam.answer_file_url) return false;
      if (filters.has_answer === 'false' && exam.answer_file_url) return false;
      if (filters.favorites_only && !exam.is_favorited) return false;

      if (qNorm) {
        const hay = normalizeSearch(
          `${exam.title} ${exam.subject?.subject_code ?? ''} ${exam.subject?.name ?? ''} ${exam.subject?.faculty?.name ?? ''} ${exam.subject?.faculty?.code ?? ''} ${exam.academic_year} ${exam.exam_type}`
        );
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });

  filtered.sort((a, b) => {
    if (filters.sort === 'popular') return b.download_count - a.download_count;
    if (filters.sort === 'oldest') return a.created_at.localeCompare(b.created_at);
    return b.created_at.localeCompare(a.created_at);
  });

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);
  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getExamById(id: string, viewer?: User | null): Promise<ExamWithDetails | null> {
  if (isSupabaseConfigured()) {
    const supabase =
      viewer || hasSupabaseServiceRoleKey()
        ? await getSupabaseDataClient()
        : createSupabasePublicClient();
    const canJoinUsers = hasSupabaseServiceRoleKey();
    const selectClause = canJoinUsers
      ? 'id, title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, answer_file_url, uploaded_by, approval_status, download_count, created_at, subjects(id, subject_code, name, faculty_id, credits, faculties(id, name, code)), users(id, full_name, student_id, email, role)'
      : 'id, title, subject_id, academic_year, semester, exam_type, file_url, storage_provider, answer_file_url, uploaded_by, approval_status, download_count, created_at, subjects(id, subject_code, name, faculty_id, credits, faculties(id, name, code))';
    const { data, error } = await supabase
      .from('exams')
      .select(selectClause)
      .eq('id', id)
      .single();
    if (error || !data) return null;
    const row = data as unknown as Record<string, unknown>;

    if (
      row.approval_status !== 'approved' &&
      viewer?.role !== 'admin' &&
      viewer?.id !== row.uploaded_by
    ) {
      return null;
    }

    let isFavorited = false;
    if (viewer) {
      const { data: fav } = await supabase
        .from('favorites')
        .select('exam_id')
        .eq('user_id', viewer.id)
        .eq('exam_id', id)
        .maybeSingle();
      isFavorited = Boolean(fav);
    }

    const subj = (Array.isArray(row.subjects) ? row.subjects[0] : row.subjects) as
      | (Subject & { faculties?: Faculty | Faculty[] | null })
      | null;
    const faculty = subj
      ? ((Array.isArray(subj.faculties) ? subj.faculties[0] : subj.faculties) ?? null)
      : null;

    return {
      id: row.id as string,
      title: row.title as string,
      subject_id: row.subject_id as string,
      academic_year: row.academic_year as string,
      semester: row.semester as Semester,
      exam_type: row.exam_type as ExamType,
      file_url: row.file_url as string,
      storage_provider: row.storage_provider as StorageProvider,
      answer_file_url: (row.answer_file_url as string | null) ?? null,
      uploaded_by: row.uploaded_by as string,
      approval_status: row.approval_status as ApprovalStatus,
      download_count: row.download_count as number,
      created_at: row.created_at as string,
      subject: subj ? { ...subj, faculty } : null,
      uploader: (Array.isArray(row.users) ? row.users[0] : row.users) as ExamWithDetails['uploader'] ?? null,
      is_favorited: isFavorited,
    };
  }

  const db = getDemoDb();
  const exam = db.exams.find((e) => e.id === id);
  if (!exam) return null;
  if (exam.approval_status !== 'approved' && viewer?.role !== 'admin' && viewer?.id !== exam.uploaded_by) {
    return null;
  }
  return hydrateDemoExam(exam, viewer?.id);
}

export async function createExam(input: {
  title: string;
  subject_id: string;
  academic_year: string;
  semester: Semester;
  exam_type: ExamType;
  file_url: string;
  storage_provider: StorageProvider;
  answer_file_url?: string | null;
  uploaded_by: string;
  approval_status: ApprovalStatus;
}): Promise<ExamWithDetails> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('exams')
      .insert({
        title: input.title,
        subject_id: input.subject_id,
        academic_year: input.academic_year,
        semester: input.semester,
        exam_type: input.exam_type,
        file_url: input.file_url,
        storage_provider: input.storage_provider,
        answer_file_url: input.answer_file_url || null,
        uploaded_by: input.uploaded_by,
        approval_status: input.approval_status,
      })
      .select('id')
      .single();
    if (error || !data) throw error ?? new Error('Không thể tạo đề thi.');
    const hydrated = await getExamById(data.id, {
      id: input.uploaded_by,
      role: 'admin',
    } as User);
    if (!hydrated) throw new Error('Không thể tải lại thông tin đề thi vừa tạo.');
    return hydrated;
  }

  const db = getDemoDb();
  const subject = db.subjects.find((s) => s.id === input.subject_id);
  if (!subject) throw new Error('Môn học không tồn tại.');
  const created: Exam = {
    id: newUuid(),
    title: input.title,
    subject_id: input.subject_id,
    academic_year: input.academic_year,
    semester: input.semester,
    exam_type: input.exam_type,
    file_url: input.file_url,
    storage_provider: input.storage_provider,
    answer_file_url: input.answer_file_url || null,
    uploaded_by: input.uploaded_by,
    approval_status: input.approval_status,
    download_count: 0,
    created_at: new Date().toISOString(),
  };
  db.exams.unshift(created);
  return hydrateDemoExam(created, input.uploaded_by);
}

export async function updateExam(
  id: string,
  input: Partial<
    Pick<
      Exam,
      | 'title'
      | 'subject_id'
      | 'academic_year'
      | 'semester'
      | 'exam_type'
      | 'file_url'
      | 'storage_provider'
      | 'answer_file_url'
      | 'approval_status'
    >
  >
): Promise<ExamWithDetails | null> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('exams')
      .update(input)
      .eq('id', id)
      .select('id')
      .single();
    if (error || !data) return null;
    return getExamById(data.id, { id: '', role: 'admin' } as User);
  }

  const db = getDemoDb();
  const idx = db.exams.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  db.exams[idx] = { ...db.exams[idx], ...input };
  return hydrateDemoExam(db.exams[idx]);
}

export async function deleteExam(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { error } = await supabase.from('exams').delete().eq('id', id);
    return !error;
  }
  const db = getDemoDb();
  const idx = db.exams.findIndex((e) => e.id === id);
  if (idx === -1) return false;
  db.exams.splice(idx, 1);
  db.favorites = db.favorites.filter((f) => f.exam_id !== id);
  db.comments = db.comments.filter((c) => c.exam_id !== id);
  return true;
}

export async function incrementExamDownload(id: string): Promise<number | null> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase.rpc('increment_download_count', {
      target_exam_id: id,
    });
    if (error) return null;
    return Number(data ?? 0);
  }
  const db = getDemoDb();
  const exam = db.exams.find((e) => e.id === id);
  if (!exam || exam.approval_status !== 'approved') return null;
  exam.download_count += 1;
  return exam.download_count;
}

// ============================================================
// FAVORITES & COMMENTS
// ============================================================
export async function toggleFavorite(userId: string, examId: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data: existing } = await supabase
      .from('favorites')
      .select('exam_id')
      .eq('user_id', userId)
      .eq('exam_id', examId)
      .maybeSingle();

    if (existing) {
      await supabase.from('favorites').delete().eq('user_id', userId).eq('exam_id', examId);
      return false;
    }
    await supabase.from('favorites').insert({ user_id: userId, exam_id: examId });
    return true;
  }
  const db = getDemoDb();
  const idx = db.favorites.findIndex((f) => f.user_id === userId && f.exam_id === examId);
  if (idx >= 0) {
    db.favorites.splice(idx, 1);
    return false;
  }
  db.favorites.push({ user_id: userId, exam_id: examId, created_at: new Date().toISOString() });
  return true;
}

export async function listComments(examId: string): Promise<CommentWithUser[]> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('comments')
      .select('id, exam_id, user_id, content, created_at')
      .eq('exam_id', examId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      exam_id: row.exam_id as string,
      user_id: row.user_id as string,
      content: row.content as string,
      created_at: row.created_at as string,
      user: null,
    }));
  }
  const db = getDemoDb();
  return db.comments
    .filter((c) => c.exam_id === examId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map((c) => {
      const u = db.users.find((user) => user.id === c.user_id);
      return {
        ...c,
        user: u
          ? { id: u.id, full_name: u.full_name, student_id: u.student_id, role: u.role }
          : null,
      };
    });
}

export async function createComment(input: {
  exam_id: string;
  user_id: string;
  content: string;
}): Promise<CommentWithUser> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('comments')
      .insert(input)
      .select('id, exam_id, user_id, content, created_at, users(id, full_name, student_id, role)')
      .single();
    if (error || !data) throw error ?? new Error('Không thể gửi bình luận.');
    return {
      id: data.id,
      exam_id: data.exam_id,
      user_id: data.user_id,
      content: data.content,
      created_at: data.created_at,
      user: (Array.isArray(data.users) ? data.users[0] : data.users) as CommentWithUser['user'],
    };
  }
  const db = getDemoDb();
  const created = {
    id: newUuid(),
    exam_id: input.exam_id,
    user_id: input.user_id,
    content: input.content,
    created_at: new Date().toISOString(),
  };
  db.comments.unshift(created);
  const u = db.users.find((user) => user.id === input.user_id);
  return {
    ...created,
    user: u ? { id: u.id, full_name: u.full_name, student_id: u.student_id, role: u.role } : null,
  };
}

export async function deleteComment(id: string, requester: User): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data: existing } = await supabase
      .from('comments')
      .select('user_id')
      .eq('id', id)
      .single();
    if (!existing) return false;
    if (existing.user_id !== requester.id && requester.role !== 'admin') return false;
    const { error } = await supabase.from('comments').delete().eq('id', id);
    return !error;
  }
  const db = getDemoDb();
  const idx = db.comments.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  if (db.comments[idx].user_id !== requester.id && requester.role !== 'admin') return false;
  db.comments.splice(idx, 1);
  return true;
}

// ============================================================
// USERS (Admin)
// ============================================================
export async function listUsers(q?: string): Promise<UserWithFaculty[]> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    let query = supabase
      .from('users')
      .select('id, full_name, student_id, email, role, faculty_id, status, created_at, faculties(id, name, code)')
      .order('created_at', { ascending: false });
    if (q && q.trim()) {
      const term = q.trim();
      query = query.or(`full_name.ilike.%${term}%,email.ilike.%${term}%,student_id.ilike.%${term}%`);
    }
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      full_name: row.full_name as string,
      student_id: (row.student_id as string | null) ?? null,
      email: row.email as string,
      role: row.role as UserRole,
      faculty_id: (row.faculty_id as string | null) ?? null,
      status: row.status as UserStatus,
      created_at: row.created_at as string,
      faculty: (Array.isArray(row.faculties) ? row.faculties[0] : row.faculties) as Faculty | null,
    }));
  }

  const db = getDemoDb();
  const qNorm = q ? normalizeSearch(q) : '';
  return db.users
    .filter((u) => {
      if (!qNorm) return true;
      return normalizeSearch(`${u.full_name} ${u.email} ${u.student_id ?? ''}`).includes(qNorm);
    })
    .map(({ password_hash: _ignored, ...safe }) => ({
      ...safe,
      faculty: safe.faculty_id ? db.faculties.find((f) => f.id === safe.faculty_id) ?? null : null,
    }))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function updateUserAdmin(
  id: string,
  input: Partial<{ role: UserRole; status: UserStatus; faculty_id: string | null; full_name: string }>
): Promise<UserWithFaculty | null> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('users')
      .update(input)
      .eq('id', id)
      .select('id, full_name, student_id, email, role, faculty_id, status, created_at, faculties(id, name, code)')
      .single();
    if (error || !data) return null;
    return {
      id: data.id,
      full_name: data.full_name,
      student_id: data.student_id,
      email: data.email,
      role: data.role as UserRole,
      faculty_id: data.faculty_id,
      status: data.status as UserStatus,
      created_at: data.created_at,
      faculty: (Array.isArray(data.faculties) ? data.faculties[0] : data.faculties) as Faculty | null,
    };
  }
  const db = getDemoDb();
  const idx = db.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  db.users[idx] = { ...db.users[idx], ...input };
  const { password_hash: _ignored, ...safe } = db.users[idx];
  return {
    ...safe,
    faculty: safe.faculty_id ? db.faculties.find((f) => f.id === safe.faculty_id) ?? null : null,
  };
}

// ============================================================
// STATS (Admin Dashboard & Public Summary)
// ============================================================
export async function getDashboardStats(): Promise<DashboardStats> {
  const [faculties, subjects, users, recentPendingRes] = await Promise.all([
    listFaculties(),
    listSubjects(),
    listUsers(),
    listExams({ approval_status: 'pending', limit: 5, page: 1 }, { id: 'system', role: 'admin' } as User),
  ]);

  let lightExams: Array<{
    id: string;
    approval_status: ApprovalStatus;
    download_count: number;
    exam_type: ExamType;
    subject_id: string;
  }> = [];

  if (!isSupabaseConfigured()) {
    const allRes = await listExams(
      { approval_status: 'all', limit: 5000, page: 1 },
      { id: 'system', role: 'admin' } as User
    );
    lightExams = allRes.data;
  } else {
    const supabase = await getSupabaseDataClient();
    const { data, error } = await supabase
      .from('exams')
      .select('id, approval_status, download_count, exam_type, subject_id')
      .range(0, 4999);
    if (error) {
      throw new Error(error.message);
    }
    lightExams = (data ?? []) as typeof lightExams;
  }

  const subjectFacultyMap = new Map(subjects.map((s) => [s.id, s.faculty_id]));
  const approvedExams = lightExams.filter((e) => e.approval_status === 'approved');
  const pendingCount = lightExams.filter((e) => e.approval_status === 'pending').length;
  const rejectedCount = lightExams.filter((e) => e.approval_status === 'rejected').length;
  const totalDownloads = approvedExams.reduce((sum, e) => sum + Number(e.download_count || 0), 0);

  const examsByFaculty = faculties.map((f) => {
    const fExams = approvedExams.filter((e) => subjectFacultyMap.get(e.subject_id) === f.id);
    return {
      faculty_code: f.code,
      faculty_name: f.name,
      count: fExams.length,
      downloads: fExams.reduce((sum, e) => sum + Number(e.download_count || 0), 0),
    };
  });

  const types: ExamType[] = ['Giữa kỳ', 'Cuối kỳ', 'Đề cương'];
  const examsByType = types.map((t) => ({
    exam_type: t,
    count: approvedExams.filter((e) => e.exam_type === t).length,
  }));

  const topSubjects = subjects
    .map((s) => {
      const sExams = approvedExams.filter((e) => e.subject_id === s.id);
      return {
        subject_code: s.subject_code,
        name: s.name,
        exam_count: sExams.length,
        download_count: sExams.reduce((sum, e) => sum + Number(e.download_count || 0), 0),
      };
    })
    .sort((a, b) => b.download_count - a.download_count)
    .slice(0, 6);

  return {
    totalExams: lightExams.length,
    approvedExams: approvedExams.length,
    pendingExams: pendingCount,
    rejectedExams: rejectedCount,
    totalSubjects: subjects.length,
    totalFaculties: faculties.length,
    totalUsers: users.length,
    totalDownloads,
    examsByFaculty,
    examsByType,
    topSubjects,
    recentPendingExams: recentPendingRes.data,
  };
}
