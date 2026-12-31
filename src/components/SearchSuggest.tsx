'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, BookOpen, FileText } from 'lucide-react';
import type { ExamWithDetails, SubjectWithFaculty } from '@/types/database';

interface SearchSuggestProps {
  placeholder?: string;
  initialValue?: string;
  onSubmitSearch?: (query: string) => void;
  size?: 'md' | 'lg';
}

export function SearchSuggest({
  placeholder = 'Nhập mã môn (VD: INT1340, BAS1150) hoặc tên môn học...',
  initialValue = '',
  onSubmitSearch,
  size = 'lg',
}: SearchSuggestProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [subjects, setSubjects] = useState<SubjectWithFaculty[]>([]);
  const [exams, setExams] = useState<ExamWithDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSubjects([]);
      setExams([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const [subjRes, examRes] = await Promise.all([
          fetch(`/api/subjects?q=${encodeURIComponent(trimmed)}`),
          fetch(`/api/exams?q=${encodeURIComponent(trimmed)}&limit=4`),
        ]);
        if (subjRes.ok) {
          const subjJson = await subjRes.json();
          setSubjects((subjJson.data ?? []).slice(0, 4));
        }
        if (examRes.ok) {
          const examJson = await examRes.json();
          setExams(examJson.data ?? []);
        }
        setOpen(true);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    if (onSubmitSearch) {
      onSubmitSearch(query.trim());
    } else {
      router.push(`/exams?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 sm:left-4 sm:h-5 sm:w-5"
          style={{ color: 'var(--color-text-muted)' }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim().length >= 2) setOpen(true);
          }}
          placeholder={placeholder}
          aria-label="Tìm kiếm đề thi PTIT"
          className={`ptit-input w-full pl-9 pr-20 sm:pl-12 sm:pr-28 ${
            size === 'lg' ? 'py-3 text-sm shadow-elevated sm:py-3.5 sm:text-base' : 'py-2.5 text-sm'
          }`}
        />
        <button
          type="submit"
          className={`ptit-btn-primary absolute right-1.5 ${
            size === 'lg' ? 'px-3 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm' : 'px-3 py-1.5 text-xs'
          }`}
        >
          Tìm
        </button>
      </form>

      {open && (subjects.length > 0 || exams.length > 0 || loading) && (
        <div
          className="ptit-card absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl shadow-elevated"
          style={{ backgroundColor: 'var(--color-surface-elevated)' }}
        >
          {loading && (
            <div className="px-4 py-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Đang tìm kiếm trong kho đề PTIT...
            </div>
          )}

          {!loading && subjects.length > 0 && (
            <div>
              <div
                className="border-b px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--color-surface-muted)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                Môn học gợi ý
              </div>
              {subjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setQuery(s.subject_code);
                    router.push(`/exams?subject_code=${encodeURIComponent(s.subject_code)}`);
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-primary-soft)]"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
                    <span className="font-bold" style={{ color: 'var(--color-primary)' }}>
                      {s.subject_code}
                    </span>
                    <span style={{ color: 'var(--color-text)' }}>{s.name}</span>
                  </span>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {s.exam_count ?? 0} đề
                  </span>
                </button>
              ))}
            </div>
          )}

          {!loading && exams.length > 0 && (
            <div>
              <div
                className="border-y px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--color-surface-muted)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                Đề thi khớp từ khóa
              </div>
              {exams.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(`/exams/${ex.id}`);
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-primary-soft)]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <FileText className="h-4 w-4 shrink-0" style={{ color: 'var(--color-text-muted)' }} />
                    <span className="truncate font-semibold" style={{ color: 'var(--color-text)' }}>
                      {ex.title}
                    </span>
                  </span>
                  <span className="ml-2 shrink-0 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {ex.academic_year}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
