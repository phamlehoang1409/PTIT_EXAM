import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen,
  CheckCircle2,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { listExams, listFaculties, listSubjects } from '@/lib/repository';
import { SearchSuggest } from '@/components/SearchSuggest';
import { HomeLeaderboard } from '@/components/HomeLeaderboard';
import { APP_NAME, INSTITUTE_NAME } from '@/lib/constants';

export const revalidate = 60;

export default async function HomePage() {
  let faculties: Awaited<ReturnType<typeof listFaculties>> = [];
  let subjects: Awaited<ReturnType<typeof listSubjects>> = [];
  let examsRes: Awaited<ReturnType<typeof listExams>> = {
    data: [],
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
  };
  let dataLoadError: string | null = null;

  try {
    [faculties, subjects, examsRes] = await Promise.all([
      listFaculties(),
      listSubjects(),
      listExams({ sort: 'popular', limit: 6, page: 1 }),
    ]);
  } catch (err) {
    console.error('[HomePage] Failed to load data from Supabase:', err);
    const message =
      err instanceof Error
        ? err.message
        : (err as { message?: string })?.message || 'Không thể kết nối cơ sở dữ liệu.';
    dataLoadError = message;
  }

  const totalDownloads = examsRes.data.reduce((sum, e) => sum + e.download_count, 0);

  return (
    <div>
      {dataLoadError && (
        <div
          className="border-b px-4 py-3 text-center text-sm font-semibold"
          style={{
            backgroundColor: 'var(--color-danger-bg)',
            borderColor: 'var(--color-danger-border)',
            color: 'var(--color-danger-text)',
          }}
        >
          Chưa đọc được dữ liệu từ Supabase: <span>{dataLoadError}</span>.
        </div>
      )}

      {/* Search-First Hero Section */}
      <section className="ptit-hero py-8 sm:py-12">
        <div className="animate-fade-up mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <div className="mb-3 flex justify-center sm:mb-5">
            <div
              className="rounded-full p-1 shadow-elevated sm:p-1.5"
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-primary-border)',
              }}
            >
              <Image
                src="/ptit-logo.png"
                alt="Logo PTIT"
                width={72}
                height={72}
                className="h-14 w-14 rounded-full object-contain sm:h-[76px] sm:w-[76px]"
                priority
              />
            </div>
          </div>

          <div
            className="mb-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:mb-3 sm:gap-2 sm:px-4 sm:py-1 sm:text-xs"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-primary-border)',
              color: 'var(--color-primary)',
            }}
          >
            <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            {INSTITUTE_NAME}
          </div>

          <h1
            className="text-2xl font-bold leading-snug tracking-tight sm:text-5xl sm:leading-tight"
            style={{ color: 'var(--color-text)' }}
          >
            <span style={{ color: 'var(--color-primary)' }}>{APP_NAME}</span>
          </h1>

          <p
            className="mx-auto mt-2 max-w-xl text-sm leading-relaxed sm:mt-3 sm:text-lg"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Gõ mã môn hoặc tên môn học để tìm ngay đề thi, đề cương và tài liệu ôn tập PTIT.
          </p>

          {/* Instant Search Bar */}
          <div className="mx-auto mt-6 max-w-2xl sm:mt-8">
            <SearchSuggest size="lg" />

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              <Link
                href="/exams"
                className="ptit-btn-primary inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <FileText className="h-4 w-4 shrink-0" />
                Mở Kho đề thi
              </Link>
              <Link
                href="/practice"
                className="ptit-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                Thi thử trắc nghiệm
              </Link>
            </div>

            <div
              className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-[11px] sm:gap-2 sm:text-xs"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span className="font-bold">Gợi ý nhanh:</span>
              {['INT1340', 'INT1306', 'INT1313', 'BAS1150'].map((code) => (
                <Link
                  key={code}
                  href={`/exams?subject_code=${code}`}
                  className="rounded-full border px-2.5 py-0.5 font-semibold transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border-strong)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {code}
                </Link>
              ))}
            </div>
          </div>

          {/* Compact KPI Strip */}
          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-4 gap-2 sm:mt-10 sm:gap-3">
            {[
              { label: 'Khoa', value: faculties.length, icon: GraduationCap },
              { label: 'Môn học', value: subjects.length, icon: BookOpen },
              { label: 'Đề thi', value: examsRes.total, icon: FileCheck2 },
              { label: 'Lượt tải', value: totalDownloads, icon: Download },
            ].map((stat) => (
              <div
                key={stat.label}
                className="ptit-card rounded-xl px-2 py-2.5 text-center sm:rounded-2xl sm:px-3 sm:py-3"
              >
                <div className="text-base font-bold tracking-tight sm:text-xl" style={{ color: 'var(--color-text)' }}>
                  {stat.value.toLocaleString('vi-VN')}
                </div>
                <div className="truncate text-[10px] font-semibold sm:text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-time Leaderboard on Homepage */}
      <HomeLeaderboard />
    </div>
  );
}
