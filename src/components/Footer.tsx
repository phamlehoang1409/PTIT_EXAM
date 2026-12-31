import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { APP_NAME, INSTITUTE_NAME } from '@/lib/constants';

export function Footer() {
  return (
    <footer
      className="mt-16 border-t"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-secondary)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Image src="/ptit-logo.png" alt="Logo PTIT" width={38} height={38} className="object-contain" />
              <div>
                <div className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                  {APP_NAME}
                </div>
                <div className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  {INSTITUTE_NAME}
                </div>
              </div>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed">
              Nền tảng tổng hợp, tra cứu và chia sẻ bộ đề ôn thi giữa kỳ, cuối kỳ và đề cương
              học phần dành riêng cho sinh viên và giảng viên PTIT. Mọi tài liệu đều được kiểm
              duyệt trước khi công bố.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text)' }}>
              Danh mục
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/exams" className="hover:underline">
                  Kho đề thi
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:underline">
                  Danh mục môn học
                </Link>
              </li>
              <li>
                <Link href="/contribute" className="hover:underline">
                  Đóng góp đề thi
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="hover:underline">
                  Đề thi yêu thích
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text)' }}>
              Quy định truy cập
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Hỗ trợ email: @stu.ptit.edu.vn</li>
              <li>Giảng viên / Admin: @ptit.edu.vn</li>
              <li>Kiểm duyệt chặt chẽ bản quyền</li>
              <li>
                <Link href="/sources" className="hover:underline">
                  Kho nguồn tài liệu công khai PTIT
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs sm:flex-row"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
        >
          <span>© 2026 {APP_NAME} — Học viện Công nghệ Bưu chính Viễn thông.</span>
          <span>Phát triển với Next.js, TypeScript, Supabase &amp; Tailwind CSS.</span>
        </div>
      </div>
    </footer>
  );
}
