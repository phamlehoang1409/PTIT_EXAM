'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  MessageSquare,
  Calendar,
} from 'lucide-react';
import type { ExamWithDetails } from '@/types/database';
import { APPROVAL_STATUS_LABELS, STORAGE_PROVIDER_LABELS } from '@/lib/constants';

interface ExamCardProps {
  exam: ExamWithDetails;
  onPreview?: (exam: ExamWithDetails) => void;
  onFavoriteToggled?: (examId: string, isFavorited: boolean) => void;
  showStatus?: boolean;
  isAuthenticated?: boolean;
}

export function ExamCard({
  exam,
  onPreview,
  onFavoriteToggled,
  showStatus = false,
  isAuthenticated = false,
}: ExamCardProps) {
  const [favorited, setFavorited] = useState(Boolean(exam.is_favorited));
  const [busyFav, setBusyFav] = useState(false);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    setBusyFav(true);
    try {
      const res = await fetch(`/api/exams/${exam.id}/favorite`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setFavorited(Boolean(data.is_favorited));
        onFavoriteToggled?.(exam.id, Boolean(data.is_favorited));
      }
    } finally {
      setBusyFav(false);
    }
  };

  return (
    <article className="ptit-card ptit-card-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-3.5 sm:rounded-2xl sm:p-5">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(90deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
        }}
      />
      <div>
        {/* Top Row: Badges */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {exam.subject?.subject_code && (
              <span
                className="rounded px-2 py-0.5 text-xs font-bold tracking-wide"
                style={{
                  backgroundColor: 'var(--color-primary)',
                  color: '#FFFFFF',
                }}
              >
                {exam.subject.subject_code}
              </span>
            )}
            <span
              className="rounded border px-2 py-0.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--color-surface-muted)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-secondary)',
              }}
            >
              {exam.exam_type}
            </span>
            {exam.answer_file_url && (
              <span className="badge-approved inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-bold">
                <CheckCircle2 className="h-3 w-3" />
                Có đáp án
              </span>
            )}
            {showStatus && (
              <span
                className={`rounded px-2 py-0.5 text-xs font-bold ${
                  exam.approval_status === 'approved'
                    ? 'badge-approved'
                    : exam.approval_status === 'pending'
                    ? 'badge-pending'
                    : 'badge-rejected'
                }`}
              >
                {APPROVAL_STATUS_LABELS[exam.approval_status]}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={busyFav}
            onClick={handleToggleFavorite}
            aria-label={favorited ? 'Bỏ lưu đề thi' : 'Lưu đề thi yêu thích'}
            className="rounded-full p-1.5 transition-colors hover:bg-[var(--color-primary-soft)]"
            style={{
              color: favorited ? 'var(--color-primary)' : 'var(--color-text-muted)',
            }}
          >
            <Bookmark className="h-4 w-4" fill={favorited ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Title */}
        <Link href={`/exams/${exam.id}`}>
          <h3
            className="line-clamp-2 text-base font-bold leading-snug transition-colors group-hover:text-[var(--color-primary)] sm:text-lg"
            style={{ color: 'var(--color-text)' }}
          >
            {exam.title}
          </h3>
        </Link>

        {/* Subject & Faculty */}
        <p className="mt-1.5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <FileText className="mr-1 inline h-3.5 w-3.5" />
          {exam.subject?.name || 'Môn học PTIT'}
          {exam.subject?.faculty?.code ? ` • Khoa ${exam.subject.faculty.code}` : ''}
        </p>

        {/* Metadata line */}
        <div
          className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {exam.academic_year} • {exam.semester}
          </span>
          <span className="inline-flex items-center gap-1">
            <Download className="h-3.5 w-3.5" />
            {exam.download_count} lượt tải
          </span>
          {typeof exam.comments_count === 'number' && (
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {exam.comments_count} bình luận
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div
        className="mt-3 flex items-center justify-between gap-2 border-t pt-2.5 sm:mt-4 sm:pt-3"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          {STORAGE_PROVIDER_LABELS[exam.storage_provider]}
        </span>
        <div className="flex items-center gap-2">
          {onPreview && (
            <button
              type="button"
              onClick={() => onPreview(exam)}
              className="ptit-btn-secondary inline-flex items-center gap-1 px-2.5 py-1 text-xs"
            >
              <Eye className="h-3.5 w-3.5" />
              Xem nhanh
            </button>
          )}
          <Link
            href={`/exams/${exam.id}`}
            className="ptit-btn-primary inline-flex items-center gap-1 px-3 py-1 text-xs"
          >
            Chi tiết
          </Link>
        </div>
      </div>
    </article>
  );
}
