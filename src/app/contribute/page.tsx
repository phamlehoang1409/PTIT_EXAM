'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Upload, CheckCircle2, AlertCircle, FileText, Link2 } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { ACADEMIC_YEARS, APPROVAL_STATUS_LABELS, EXAM_TYPES, SEMESTERS } from '@/lib/constants';
import type { ExamWithDetails, Faculty, StorageProvider, SubjectWithFaculty } from '@/types/database';

export default function ContributePage() {
  const { user, loading: authLoading } = useAuth();
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [subjects, setSubjects] = useState<SubjectWithFaculty[]>([]);
  const [myContributions, setMyContributions] = useState<ExamWithDetails[]>([]);

  const [title, setTitle] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [academicYear, setAcademicYear] = useState<string>(ACADEMIC_YEARS[1]);
  const [semester, setSemester] = useState<string>('HK1');
  const [examType, setExamType] = useState<string>('Cuối kỳ');
  const [sourceMode, setSourceMode] = useState<'upload' | 'external'>('upload');
  const [examFile, setExamFile] = useState<File | null>(null);
  const [answerFile, setAnswerFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [externalAnswerUrl, setExternalAnswerUrl] = useState('');
  const [storageProvider, setStorageProvider] = useState<StorageProvider>('gdrive');
  const [autoApprove, setAutoApprove] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadMeta = useCallback(async () => {
    const [facRes, subjRes] = await Promise.all([
      fetch('/api/faculties'),
      fetch('/api/subjects'),
    ]);
    if (facRes.ok) setFaculties((await facRes.json()).data ?? []);
    if (subjRes.ok) setSubjects((await subjRes.json()).data ?? []);
  }, []);

  const loadMyContributions = useCallback(async () => {
    if (!user) return;
    const [pendingRes, rejectedRes] = await Promise.all([
      fetch('/api/exams?approval_status=pending&limit=20', { cache: 'no-store' }),
      fetch('/api/exams?approval_status=rejected&limit=20', { cache: 'no-store' }),
    ]);
    const list: ExamWithDetails[] = [];
    if (pendingRes.ok) list.push(...((await pendingRes.json()).data ?? []));
    if (rejectedRes.ok) list.push(...((await rejectedRes.json()).data ?? []));
    setMyContributions(list);
  }, [user]);

  useEffect(() => {
    void loadMeta();
  }, [loadMeta]);

  useEffect(() => {
    void loadMyContributions();
  }, [loadMyContributions]);

  const filteredSubjects = facultyId
    ? subjects.filter((s) => s.faculty_id === facultyId)
    : subjects;

  const uploadSingleFile = async (file: File, kind: 'exam' | 'answer'): Promise<string> => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('kind', kind);
    const res = await fetch('/api/exams/upload', { method: 'POST', body: fd });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Tải file lên thất bại.');
    }
    return json.file_url as string;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      let fileUrl = externalUrl.trim();
      let answerFileUrl = externalAnswerUrl.trim() || null;
      let provider: StorageProvider = storageProvider;

      if (sourceMode === 'upload') {
        if (!examFile) {
          throw new Error('Vui lòng chọn file đề thi (PDF, DOCX hoặc hình ảnh).');
        }
        fileUrl = await uploadSingleFile(examFile, 'exam');
        if (answerFile) {
          answerFileUrl = await uploadSingleFile(answerFile, 'answer');
        } else {
          answerFileUrl = null;
        }
        provider = 'supabase';
      } else if (!fileUrl) {
        throw new Error('Vui lòng nhập đường dẫn file đề thi.');
      }

      const res = await fetch('/api/exams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          subject_id: subjectId,
          academic_year: academicYear,
          semester,
          exam_type: examType,
          file_url: fileUrl,
          storage_provider: provider,
          answer_file_url: answerFileUrl || '',
          auto_approve: user?.role === 'admin' ? autoApprove : false,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Không thể gửi đóng góp đề thi.');
      }

      setFeedback({ type: 'success', message: json.message });
      setTitle('');
      setExamFile(null);
      setAnswerFile(null);
      setExternalUrl('');
      setExternalAnswerUrl('');
      void loadMyContributions();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Đã xảy ra lỗi khi gửi đề thi.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="ptit-card rounded-2xl p-10">
          <Upload className="mx-auto mb-3 h-12 w-12" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            Đăng nhập để đóng góp đề thi
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Chỉ sinh viên và giảng viên có tài khoản @stu.ptit.edu.vn / @ptit.edu.vn mới có thể
            đóng góp đề thi vào kho lưu trữ.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/login" className="ptit-btn-primary px-6 py-2.5 text-sm">
              Đăng nhập ngay
            </Link>
            <Link href="/register" className="ptit-btn-secondary px-6 py-2.5 text-sm">
              Đăng ký tài khoản
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
          Đóng góp Đề thi PTIT
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Tài liệu do sinh viên đóng góp sẽ ở trạng thái <strong>Chờ duyệt</strong> cho đến khi Quản
          trị viên xác minh và xuất bản.
        </p>
      </div>

      {feedback && (
        <div
          className={`mb-6 flex items-start gap-2.5 rounded-xl border p-4 text-sm font-semibold ${
            feedback.type === 'success' ? 'badge-approved' : 'badge-rejected'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="ptit-card space-y-5 rounded-xl p-6">
        <div>
          <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Tiêu đề đề thi *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: Đề thi Cuối kỳ Cơ sở dữ liệu - Ca 1 (Có đáp án)"
            className="ptit-input w-full"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Lọc theo Khoa
            </label>
            <select
              value={facultyId}
              onChange={(e) => {
                setFacultyId(e.target.value);
                setSubjectId('');
              }}
              className="ptit-input w-full"
            >
              <option value="">Tất cả khoa</option>
              {faculties.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.code} — {f.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Môn học *
            </label>
            <select
              required
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="ptit-input w-full"
            >
              <option value="">-- Chọn môn học PTIT --</option>
              {filteredSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subject_code} — {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Năm học *
            </label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="ptit-input w-full"
            >
              {ACADEMIC_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Học kỳ *
            </label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="ptit-input w-full"
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Loại đề *
            </label>
            <select
              value={examType}
              onChange={(e) => setExamType(e.target.value)}
              className="ptit-input w-full"
            >
              {EXAM_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Source mode switch */}
        <div>
          <span className="mb-2 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Phương thức cung cấp tài liệu *
          </span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSourceMode('upload')}
              className="flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-bold transition-colors"
              style={{
                borderColor:
                  sourceMode === 'upload' ? 'var(--color-primary)' : 'var(--color-border-strong)',
                backgroundColor:
                  sourceMode === 'upload' ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                color: sourceMode === 'upload' ? 'var(--color-primary)' : 'var(--color-text)',
              }}
            >
              <FileText className="h-4 w-4" />
              Tải file trực tiếp
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('external')}
              className="flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-bold transition-colors"
              style={{
                borderColor:
                  sourceMode === 'external' ? 'var(--color-primary)' : 'var(--color-border-strong)',
                backgroundColor:
                  sourceMode === 'external' ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                color: sourceMode === 'external' ? 'var(--color-primary)' : 'var(--color-text)',
              }}
            >
              <Link2 className="h-4 w-4" />
              Liên kết Drive / GitHub
            </button>
          </div>
        </div>

        {sourceMode === 'upload' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                File đề thi (PDF, DOCX, ảnh ≤ 20MB) *
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                onChange={(e) => setExamFile(e.target.files?.[0] ?? null)}
                className="ptit-input w-full text-sm"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                File đáp án (tùy chọn)
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                onChange={(e) => setAnswerFile(e.target.files?.[0] ?? null)}
                className="ptit-input w-full text-sm"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Nguồn lưu trữ
                </label>
                <select
                  value={storageProvider}
                  onChange={(e) => setStorageProvider(e.target.value as StorageProvider)}
                  className="ptit-input w-full"
                >
                  <option value="gdrive">Google Drive</option>
                  <option value="github">GitHub</option>
                  <option value="cloudinary">Cloudinary</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Đường dẫn đề thi *
                </label>
                <input
                  type="url"
                  required
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/.../view"
                  className="ptit-input w-full"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                Đường dẫn đáp án (tùy chọn)
              </label>
              <input
                type="url"
                value={externalAnswerUrl}
                onChange={(e) => setExternalAnswerUrl(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="ptit-input w-full"
              />
            </div>
          </div>
        )}

        {user.role === 'admin' && (
          <label
            className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm font-semibold"
            style={{
              borderColor: 'var(--color-primary-border)',
              backgroundColor: 'var(--color-primary-soft)',
              color: 'var(--color-text)',
            }}
          >
            <input
              type="checkbox"
              checked={autoApprove}
              onChange={(e) => setAutoApprove(e.target.checked)}
              className="h-4 w-4 accent-[#C8102E]"
            />
            Xuất bản ngay lập tức (quyền Quản trị viên)
          </label>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="ptit-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm"
          >
            <Upload className="h-4 w-4" />
            {submitting ? 'Đang gửi đề thi...' : 'Gửi đóng góp đề thi'}
          </button>
        </div>
      </form>

      {/* User's pending / rejected contributions */}
      {myContributions.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold" style={{ color: 'var(--color-text)' }}>
            Đề thi bạn đã gửi đang xử lý
          </h2>
          <div className="space-y-3">
            {myContributions.map((ex) => (
              <div
                key={ex.id}
                className="ptit-card flex flex-wrap items-center justify-between gap-3 rounded-xl p-4"
              >
                <div>
                  <div className="font-bold" style={{ color: 'var(--color-text)' }}>
                    {ex.subject?.subject_code ? `[${ex.subject.subject_code}] ` : ''}
                    {ex.title}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {ex.academic_year} • {ex.semester} • {ex.exam_type}
                  </div>
                </div>
                <span
                  className={`rounded px-2.5 py-1 text-xs font-bold ${
                    ex.approval_status === 'pending' ? 'badge-pending' : 'badge-rejected'
                  }`}
                >
                  {APPROVAL_STATUS_LABELS[ex.approval_status]}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
