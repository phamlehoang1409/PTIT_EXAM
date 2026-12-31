'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[PTIT Exam Hub Error]:', error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="ptit-card w-full rounded-2xl p-10">
        <AlertTriangle
          className="mx-auto mb-4 h-12 w-12"
          style={{ color: 'var(--color-primary)' }}
        />
        <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
          Đã xảy ra lỗi tạm thời khi tải trang
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {error.message || 'Không thể kết nối máy chủ hoặc cơ sở dữ liệu Supabase.'}
        </p>
        {error.digest && (
          <p className="mt-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Mã lỗi (Digest): {error.digest}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="ptit-btn-primary inline-flex items-center gap-2 px-5 py-2 text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            Thử tải lại
          </button>
          <Link href="/exams" className="ptit-btn-secondary px-5 py-2 text-sm">
            Mở kho đề thi
          </Link>
        </div>
      </div>
    </div>
  );
}
