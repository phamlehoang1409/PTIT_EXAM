'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, RotateCcw, ChevronLeft, ChevronRight, FileSearch } from 'lucide-react';
import { ExamCard } from '@/components/ExamCard';
import { PdfViewer } from '@/components/PdfViewer';
import { SearchSuggest } from '@/components/SearchSuggest';
import { useAuth } from '@/components/AuthProvider';
import { useGamification } from '@/components/GamificationProvider';
import { CustomSelect } from '@/components/CustomSelect';
import { ACADEMIC_YEARS, EXAM_TYPES, SEMESTERS } from '@/lib/constants';
import type { ExamWithDetails, Faculty, SubjectWithFaculty } from '@/types/database';

function ExamsBrowserContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { awardXp } = useGamification();

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [subjects, setSubjects] = useState<SubjectWithFaculty[]>([]);
  const [exams, setExams] = useState<ExamWithDetails[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [previewExam, setPreviewExam] = useState<ExamWithDetails | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [q, setQ] = useState(searchParams.get('q') || '');
  const [facultyId, setFacultyId] = useState(searchParams.get('faculty_id') || '');
  const [subjectId, setSubjectId] = useState(searchParams.get('subject_id') || '');
  const [subjectCode, setSubjectCode] = useState(searchParams.get('subject_code') || '');
  const [academicYear, setAcademicYear] = useState(searchParams.get('academic_year') || '');
  const [semester, setSemester] = useState(searchParams.get('semester') || '');
  const [examType, setExamType] = useState(searchParams.get('exam_type') || '');
  const [hasAnswer, setHasAnswer] = useState(searchParams.get('has_answer') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');
  const [page, setPage] = useState(Number(searchParams.get('page') || 1));

  useEffect(() => {
    void (async () => {
      const [facRes, subjRes] = await Promise.all([
        fetch('/api/faculties'),
        fetch('/api/subjects'),
      ]);
      if (facRes.ok) {
        const j = await facRes.json();
        setFaculties(j.data ?? []);
      }
      if (subjRes.ok) {
        const j = await subjRes.json();
        setSubjects(j.data ?? []);
      }
    })();
  }, []);

  const filteredSubjects = facultyId
    ? subjects.filter((s) => s.faculty_id === facultyId)
    : subjects;

  const fetchExams = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (facultyId) params.set('faculty_id', facultyId);
      if (subjectId) params.set('subject_id', subjectId);
      if (subjectCode) params.set('subject_code', subjectCode);
      if (academicYear) params.set('academic_year', academicYear);
      if (semester) params.set('semester', semester);
      if (examType) params.set('exam_type', examType);
      if (hasAnswer) params.set('has_answer', hasAnswer);
      if (sort) params.set('sort', sort);
      params.set('page', String(page));
      params.set('limit', '9');

      const res = await fetch(`/api/exams?${params.toString()}`, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        setExams(json.data ?? []);
        setTotal(json.total ?? 0);
        setTotalPages(json.totalPages ?? 1);
      }
      router.replace(`/exams?${params.toString()}`, { scroll: false });
    } finally {
      setLoading(false);
    }
  }, [
    q,
    facultyId,
    subjectId,
    subjectCode,
    academicYear,
    semester,
    examType,
    hasAnswer,
    sort,
    page,
    router,
  ]);

  useEffect(() => {
    void fetchExams();
  }, [fetchExams]);

  const handleReset = () => {
    setQ('');
    setFacultyId('');
    setSubjectId('');
    setSubjectCode('');
    setAcademicYear('');
    setSemester('');
    setExamType('');
    setHasAnswer('');
    setSort('popular');
    setPage(1);
  };

  const handleDownloadFromPreview = async (exam: ExamWithDetails, kind: 'exam' | 'answer') => {
    const res = await fetch(`/api/exams/${exam.id}/download`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: kind }),
    });
    if (res.ok) {
      const data = await res.json();
      setExams((prev) =>
        prev.map((item) =>
          item.id === exam.id ? { ...item, download_count: data.download_count } : item
        )
      );
      awardXp(10, 'Tải đề thi ôn tập', 'download');
      const url = data.download_url as string;
      const target = url.includes('?') ? `${url}&download=1` : `${url}?download=1`;
      window.open(target, '_blank', 'noopener,noreferrer');
    }
  };

  const activeFilterCount = [
    facultyId,
    subjectId,
    subjectCode,
    academicYear,
    semester,
    examType,
    hasAnswer,
  ].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-8">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
          Kho Đề thi PTIT
        </h1>
        <p className="mt-0.5 hidden text-sm sm:mt-1 sm:block" style={{ color: 'var(--color-text-muted)' }}>
          Lọc đa tầng: Khoa → Môn học → Năm học → Học kỳ → Loại đề → Đáp án.
        </p>
      </div>

      {/* Filter Card */}
      <div className="ptit-card mb-4 rounded-xl p-3.5 sm:mb-8 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="flex items-center gap-2 text-sm font-bold sm:pointer-events-none"
            style={{ color: 'var(--color-text)' }}
          >
            <Filter className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
            <span>Bộ lọc nâng cao</span>
            {activeFilterCount > 0 && (
              <span
                className="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
              >
                {activeFilterCount}
              </span>
            )}
            <span className="text-xs font-semibold sm:hidden" style={{ color: 'var(--color-primary)' }}>
              {mobileFiltersOpen ? '(Ẩn)' : '(Mở)'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
            style={{ color: 'var(--color-primary)' }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đặt lại
          </button>
        </div>

        <div className={mobileFiltersOpen ? 'mb-3 sm:mb-4' : 'mb-0 sm:mb-4'}>
          <SearchSuggest
            size="md"
            initialValue={q || subjectCode}
            onSubmitSearch={(val) => {
              setSubjectCode('');
              setQ(val);
              setPage(1);
            }}
          />
        </div>

        <div
          className={`${mobileFiltersOpen ? 'grid' : 'hidden'} grid-cols-2 gap-2.5 sm:grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-6`}
        >
          <div>
            <label className="mb-1 block text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
              Khoa / Viện
            </label>
            <CustomSelect
              value={facultyId}
              onChange={(val) => {
                setFacultyId(val);
                setSubjectId('');
                setSubjectCode('');
                setPage(1);
              }}
              placeholder="Tất cả khoa"
              searchPlaceholder="Tìm khoa..."
              buttonClassName="text-sm"
              options={[
                { value: '', label: 'Tất cả khoa' },
                ...faculties.map((f) => ({ value: f.id, label: `${f.code} — ${f.name}` })),
              ]}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
              Môn học
            </label>
            <CustomSelect
              value={subjectId}
              onChange={(val) => {
                setSubjectId(val);
                setSubjectCode('');
                setPage(1);
              }}
              placeholder="Tất cả môn học"
              searchPlaceholder="Tìm mã môn..."
              buttonClassName="text-sm"
              options={[
                { value: '', label: 'Tất cả môn học' },
                ...filteredSubjects.map((s) => ({
                  value: s.id,
                  label: `${s.subject_code} — ${s.name}`,
                })),
              ]}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
              Năm học
            </label>
            <CustomSelect
              value={academicYear}
              onChange={(val) => {
                setAcademicYear(val);
                setPage(1);
              }}
              buttonClassName="text-sm"
              options={[
                { value: '', label: 'Tất cả năm' },
                ...ACADEMIC_YEARS.map((y) => ({ value: y, label: y })),
              ]}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
              Học kỳ
            </label>
            <CustomSelect
              value={semester}
              onChange={(val) => {
                setSemester(val);
                setPage(1);
              }}
              buttonClassName="text-sm"
              options={[
                { value: '', label: 'Tất cả kỳ' },
                ...SEMESTERS.map((s) => ({ value: s, label: s })),
              ]}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
              Loại đề
            </label>
            <CustomSelect
              value={examType}
              onChange={(val) => {
                setExamType(val);
                setPage(1);
              }}
              buttonClassName="text-sm"
              options={[
                { value: '', label: 'Tất cả loại' },
                ...EXAM_TYPES.map((t) => ({ value: t, label: t })),
              ]}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
              Đáp án
            </label>
            <CustomSelect
              value={hasAnswer}
              onChange={(val) => {
                setHasAnswer(val);
                setPage(1);
              }}
              buttonClassName="text-sm"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'true', label: 'Có đáp án' },
                { value: 'false', label: 'Chưa có đáp án' },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          Tìm thấy <strong style={{ color: 'var(--color-primary)' }}>{total}</strong> đề thi phù hợp
          {subjectCode && (
            <span className="ml-2 rounded px-2 py-0.5 text-xs font-bold badge-pending">
              Mã môn: {subjectCode}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="shrink-0" style={{ color: 'var(--color-text-muted)' }}>Sắp xếp:</span>
          <CustomSelect
            value={sort}
            onChange={(val) => {
              setSort(val);
              setPage(1);
            }}
            className="w-40"
            buttonClassName="py-1.5 text-xs"
            options={[
              { value: 'newest', label: 'Mới nhất' },
              { value: 'popular', label: 'Tải nhiều nhất' },
              { value: 'oldest', label: 'Cũ nhất' },
            ]}
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="ptit-card h-56 animate-pulse rounded-xl p-5" />
          ))}
        </div>
      ) : exams.length === 0 ? (
        <div className="ptit-card flex flex-col items-center justify-center rounded-xl py-16 text-center">
          <FileSearch className="mb-3 h-12 w-12" style={{ color: 'var(--color-text-muted)' }} />
          <h3 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
            Chưa tìm thấy đề thi phù hợp
          </h3>
          <p className="mt-1 max-w-md text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Thử nới lỏng bộ lọc hoặc nhập từ khóa khác (ví dụ: INT1340, BAS1150).
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="ptit-btn-primary mt-4 px-5 py-2 text-sm"
          >
            Xem toàn bộ đề thi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <ExamCard
              key={exam.id}
              exam={exam}
              isAuthenticated={Boolean(user)}
              onPreview={(ex) => setPreviewExam(ex)}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-1.5 text-sm disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" /> Trước
          </button>
          <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Trang {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-1.5 text-sm disabled:opacity-50"
          >
            Sau <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Quick PDF Preview Modal */}
      {previewExam && (
        <PdfViewer
          isModal
          title={`${previewExam.subject?.subject_code ?? ''} — ${previewExam.title}`}
          fileUrl={previewExam.file_url}
          answerFileUrl={previewExam.answer_file_url}
          onDownload={(kind) => void handleDownloadFromPreview(previewExam, kind)}
          onClose={() => setPreviewExam(null)}
        />
      )}
    </div>
  );
}

export default function ExamsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Đang tải kho đề thi...
        </div>
      }
    >
      <ExamsBrowserContent />
    </Suspense>
  );
}
