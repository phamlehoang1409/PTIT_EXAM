import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { listExams, listFaculties, listSubjects } from '@/lib/repository';
import { SearchSuggest } from '@/components/SearchSuggest';
import { ExamCard } from '@/components/ExamCard';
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
  const displayedFaculties = faculties.slice(0, 10);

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
          Chưa đọc được dữ liệu từ Supabase: <span>{dataLoadError}</span>. Nếu bạn thấy lỗi{' '}
          <code>permission denied</code>, hãy chạy file <code>supabase/fix_grants.sql</code> trong
          Supabase SQL Editor.
        </div>
      )}
      {/* Hero Section */}
      <section className="ptit-hero py-6 sm:py-16">
        <div className="animate-fade-up mx-auto max-w-5xl px-4 text-center sm:px-6">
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
                className="h-12 w-12 rounded-full object-contain sm:h-[72px] sm:w-[72px]"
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
            className="text-xl font-bold leading-snug tracking-tight sm:text-5xl sm:leading-tight"
            style={{ color: 'var(--color-text)' }}
          >
            <span style={{ color: 'var(--color-primary)' }}>{APP_NAME}</span> — Kho Đề thi &amp; Đề cương PTIT
          </h1>

          <p
            className="mx-auto mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed sm:mt-4 sm:line-clamp-none sm:text-lg"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Tra cứu nhanh đề thi giữa kỳ, cuối kỳ, đề cương kèm đáp án tham khảo theo khoa, mã môn
            học, năm học và học kỳ. Dành riêng cho sinh viên và giảng viên PTIT.
          </p>

          {/* Instant Search Bar */}
          <div className="mx-auto mt-4 max-w-2xl sm:mt-8">
            <SearchSuggest size="lg" />
            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              <Link href="/exams" className="ptit-btn-primary inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm">
                <FileText className="h-4 w-4 shrink-0" />
                Mở Kho đề thi
              </Link>
              <Link href="/practice" className="ptit-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                Thi thử &amp; Code
              </Link>
              <Link href="/subjects" className="ptit-btn-secondary col-span-2 hidden items-center justify-center gap-2 px-5 py-2.5 text-sm sm:inline-flex">
                <BookOpen className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
                Danh mục môn học
              </Link>
            </div>
            <div
              className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11px] sm:mt-4 sm:gap-2 sm:text-xs"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span className="font-bold">Nhanh:</span>
              {['INT1340', 'INT1306', 'INT1313', 'BAS1150'].map((code) => (
                <Link
                  key={code}
                  href={`/exams?subject_code=${code}`}
                  className="rounded-full border px-2 py-0.5 font-semibold transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:px-2.5"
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

          {/* KPI Strip */}
          <div className="mx-auto mt-5 grid max-w-3xl grid-cols-4 gap-2 sm:mt-10 sm:gap-4">
            {[
              { label: 'Khoa', value: faculties.length, icon: GraduationCap },
              { label: 'Môn học', value: subjects.length, icon: BookOpen },
              { label: 'Đề thi', value: examsRes.total, icon: FileCheck2 },
              {
                label: 'Lượt tải',
                value: totalDownloads,
                icon: Download,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="ptit-card ptit-card-hover relative overflow-hidden rounded-xl px-2 py-2.5 text-center sm:rounded-2xl sm:px-4 sm:py-4"
              >
                <div
                  className="mx-auto mb-1 hidden h-9 w-9 items-center justify-center rounded-xl sm:mb-2 sm:flex"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="text-base font-bold tracking-tight sm:text-2xl" style={{ color: 'var(--color-text)' }}>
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

      {/* Faculties Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 sm:mb-6 sm:gap-3">
          <div>
            <h2 className="text-lg font-bold sm:text-2xl" style={{ color: 'var(--color-text)' }}>
              Khám phá theo Khoa / Viện
            </h2>
            <p className="mt-0.5 hidden text-sm sm:block" style={{ color: 'var(--color-text-muted)' }}>
              Lọc nhanh toàn bộ đề thi thuộc chuyên ngành của bạn.
            </p>
          </div>
          <Link
            href="/subjects"
            className="inline-flex items-center gap-1 text-xs font-bold hover:underline sm:text-sm"
            style={{ color: 'var(--color-primary)' }}
          >
            Tất cả <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-5">
          {displayedFaculties.map((fac, idx) => {
            const subjCount = subjects.filter((s) => s.faculty_id === fac.id).length;
            return (
              <Link
                key={fac.id}
                href={`/exams?faculty_id=${fac.id}`}
                className={`ptit-card ptit-card-hover group rounded-xl p-3 sm:rounded-2xl sm:p-5 ${idx >= 6 ? 'hidden sm:block' : ''}`}
              >
                <div
                  className="mb-1.5 inline-flex rounded px-2 py-0.5 text-[10px] font-bold tracking-wider sm:mb-3 sm:rounded-md sm:px-2.5 sm:py-1 sm:text-xs"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary-border)',
                  }}
                >
                  {fac.code}
                </div>
                <h3
                  className="line-clamp-2 text-xs font-bold group-hover:text-[var(--color-primary)] sm:text-base"
                  style={{ color: 'var(--color-text)' }}
                >
                  {fac.name}
                </h3>
                <p className="mt-1 text-[10px] sm:mt-1.5 sm:text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {subjCount} môn học
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Exams Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 sm:mb-6 sm:gap-3">
          <div>
            <h2 className="text-lg font-bold sm:text-2xl" style={{ color: 'var(--color-text)' }}>
              Đề thi nổi bật
            </h2>
            <p className="mt-0.5 hidden text-sm sm:block" style={{ color: 'var(--color-text-muted)' }}>
              Các bộ đề đã được Quản trị viên kiểm duyệt và sinh viên đánh giá cao.
            </p>
          </div>
          <Link
            href="/exams"
            className="ptit-btn-primary inline-flex items-center gap-1 px-3 py-1.5 text-xs sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm"
          >
            Xem kho đề <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {examsRes.data.map((exam, idx) => (
            <div key={exam.id} className={idx >= 4 ? 'hidden sm:block' : ''}>
              <ExamCard exam={exam} />
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Contribution CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14">
        <div
          className="ptit-card grid grid-cols-1 gap-4 rounded-2xl p-5 sm:gap-8 sm:p-8 md:grid-cols-3 md:items-center"
          style={{
            background:
              'linear-gradient(120deg, var(--color-surface) 0%, var(--color-primary-soft) 100%)',
          }}
        >
          <div className="md:col-span-2">
            <div
              className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider sm:mb-2 sm:text-xs"
              style={{ color: 'var(--color-primary)' }}
            >
              <ShieldCheck className="h-4 w-4" />
              Cộng đồng học tập PTIT
            </div>
            <h2 className="text-lg font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
              Chung tay xây dựng kho đề ôn thi chất lượng cho các khóa sau
            </h2>
            <ul
              className="mt-4 hidden grid-cols-1 gap-2 text-sm sm:grid sm:grid-cols-2"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                Xác thực email @stu.ptit.edu.vn / @ptit.edu.vn
              </li>
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                Hỗ trợ xem trước PDF trực tiếp trên web
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                Admin duyệt kỹ trước khi xuất bản
              </li>
              <li className="flex items-center gap-2">
                <Download className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                Lưu trữ đề yêu thích &amp; bình luận trao đổi
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-col sm:gap-3 md:items-end">
            <Link
              href="/contribute"
              className="ptit-btn-primary inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:gap-2 sm:px-6 sm:py-3 sm:text-base"
            >
              <Upload className="h-4 w-4 sm:h-5 sm:w-5" />
              Đóng góp đề
            </Link>
            <Link
              href="/sources"
              className="ptit-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:gap-2 sm:px-6 sm:text-sm"
            >
              Nguồn ngoài PTIT
            </Link>
            <Link
              href="/register"
              className="ptit-btn-secondary hidden items-center justify-center gap-2 px-6 py-2.5 text-sm sm:inline-flex"
            >
              Đăng ký bằng email PTIT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
