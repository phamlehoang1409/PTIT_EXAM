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

export const dynamic = 'force-dynamic';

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
  let allApprovedRes: Awaited<ReturnType<typeof listExams>> = {
    data: [],
    total: 0,
    page: 1,
    limit: 100,
    totalPages: 1,
  };
  let dataLoadError: string | null = null;

  try {
    [faculties, subjects, examsRes, allApprovedRes] = await Promise.all([
      listFaculties(),
      listSubjects(),
      listExams({ sort: 'popular', limit: 6, page: 1 }),
      listExams({ limit: 100, page: 1 }),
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
  const totalDownloadsAll = allApprovedRes.data.reduce((sum, e) => sum + e.download_count, 0);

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
      <section
        className="border-b py-14 sm:py-20"
        style={{
          background:
            'linear-gradient(135deg, var(--color-surface) 0%, var(--color-primary-soft) 100%)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="mb-5 flex justify-center">
            <Image
              src="/ptit-logo.png"
              alt="Logo PTIT"
              width={72}
              height={72}
              className="rounded-full object-contain shadow-md"
              priority
            />
          </div>

          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-primary-border)',
              color: 'var(--color-primary)',
            }}
          >
            <GraduationCap className="h-4 w-4" />
            {INSTITUTE_NAME}
          </div>

          <h1
            className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
            style={{ color: 'var(--color-text)' }}
          >
            <span style={{ color: 'var(--color-primary)' }}>{APP_NAME}</span> — Nền tảng Tổng hợp
            Đề thi &amp; Đề cương PTIT
          </h1>

          <p
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Tra cứu nhanh đề thi giữa kỳ, cuối kỳ, đề cương kèm đáp án tham khảo theo khoa, mã môn
            học, năm học và học kỳ. Dành riêng cho sinh viên và giảng viên PTIT.
          </p>

          {/* Instant Search Bar */}
          <div className="mx-auto mt-8 max-w-2xl">
            <SearchSuggest size="lg" />
            <div
              className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span className="font-bold">Gợi ý nhanh:</span>
              {['INT1340', 'INT1306', 'INT1313', 'BAS1150', 'BAS1203'].map((code) => (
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

          {/* KPI Strip */}
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Khoa / Viện', value: faculties.length, icon: GraduationCap },
              { label: 'Môn học', value: subjects.length, icon: BookOpen },
              { label: 'Đề đã kiểm duyệt', value: allApprovedRes.total, icon: FileCheck2 },
              {
                label: 'Lượt tải xuống',
                value: totalDownloadsAll || totalDownloads,
                icon: Download,
              },
            ].map((stat) => (
              <div key={stat.label} className="ptit-card rounded-xl px-4 py-4 text-center">
                <stat.icon
                  className="mx-auto mb-1.5 h-5 w-5"
                  style={{ color: 'var(--color-primary)' }}
                />
                <div className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
                  {stat.value.toLocaleString('vi-VN')}
                </div>
                <div className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculties Section */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
              Khám phá theo Khoa / Viện
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Lọc nhanh toàn bộ đề thi thuộc chuyên ngành của bạn.
            </p>
          </div>
          <Link
            href="/subjects"
            className="inline-flex items-center gap-1 text-sm font-bold hover:underline"
            style={{ color: 'var(--color-primary)' }}
          >
            Xem tất cả môn học <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {faculties.map((fac) => {
            const subjCount = subjects.filter((s) => s.faculty_id === fac.id).length;
            return (
              <Link
                key={fac.id}
                href={`/exams?faculty_id=${fac.id}`}
                className="ptit-card group rounded-xl p-5 transition-all hover:border-[var(--color-primary)]"
              >
                <div
                  className="mb-3 inline-flex rounded-md px-2.5 py-1 text-xs font-bold tracking-wider"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary-border)',
                  }}
                >
                  {fac.code}
                </div>
                <h3
                  className="text-base font-bold group-hover:text-[var(--color-primary)]"
                  style={{ color: 'var(--color-text)' }}
                >
                  {fac.name}
                </h3>
                <p className="mt-1.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {subjCount} môn học đã cập nhật
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Exams Section */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
              Đề thi được tải nhiều nhất
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Các bộ đề đã được Quản trị viên kiểm duyệt và sinh viên đánh giá cao.
            </p>
          </div>
          <Link
            href="/exams"
            className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm"
          >
            Xem toàn bộ kho đề <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {examsRes.data.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>
      </section>

      {/* Trust & Contribution CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div
          className="ptit-card grid grid-cols-1 gap-8 rounded-2xl p-8 md:grid-cols-3 md:items-center"
          style={{
            background:
              'linear-gradient(120deg, var(--color-surface) 0%, var(--color-primary-soft) 100%)',
          }}
        >
          <div className="md:col-span-2">
            <div
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--color-primary)' }}
            >
              <ShieldCheck className="h-4 w-4" />
              Cộng đồng học tập PTIT minh bạch
            </div>
            <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
              Chung tay xây dựng kho đề ôn thi chất lượng cho các khóa sau
            </h2>
            <ul
              className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2"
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

          <div className="flex flex-col gap-3 md:items-end">
            <Link
              href="/contribute"
              className="ptit-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-base"
            >
              <Upload className="h-5 w-5" />
              Đóng góp đề thi ngay
            </Link>
            <Link
              href="/register"
              className="ptit-btn-secondary inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm"
            >
              Đăng ký bằng email PTIT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
