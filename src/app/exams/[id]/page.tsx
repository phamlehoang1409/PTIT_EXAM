'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  Download,
  MessageSquare,
  Send,
  ThumbsUp,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { PdfViewer } from '@/components/PdfViewer';
import { useAuth } from '@/components/AuthProvider';
import { useGamification } from '@/components/GamificationProvider';
import { APPROVAL_STATUS_LABELS, STORAGE_PROVIDER_LABELS } from '@/lib/constants';
import type { CommentWithUser, ExamWithDetails } from '@/types/database';

export default function ExamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { awardXp } = useGamification();

  const [exam, setExam] = useState<ExamWithDetails | null>(null);
  const [comments, setComments] = useState<CommentWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [upvotes, setUpvotes] = useState<Record<string, { count: number; voted: boolean }>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('ptit-comment-upvotes-v1');
      if (raw) setUpvotes(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const toggleUpvote = (commentId: string) => {
    setUpvotes((prev) => {
      const cur = prev[commentId] ?? { count: 0, voted: false };
      const next = {
        ...prev,
        [commentId]: {
          count: cur.voted ? Math.max(0, cur.count - 1) : cur.count + 1,
          voted: !cur.voted,
        },
      };
      try {
        window.localStorage.setItem('ptit-comment-upvotes-v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [examRes, cmtRes] = await Promise.all([
        fetch(`/api/exams/${id}`, { cache: 'no-store' }),
        fetch(`/api/exams/${id}/comments`, { cache: 'no-store' }),
      ]);
      if (!examRes.ok) {
        const j = await examRes.json();
        setError(j.error || 'Không tìm thấy đề thi.');
        return;
      }
      const examJson = await examRes.json();
      setExam(examJson.data);
      if (cmtRes.ok) {
        const cmtJson = await cmtRes.json();
        setComments(cmtJson.data ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleDownload = async (kind: 'exam' | 'answer') => {
    if (!exam) return;
    const res = await fetch(`/api/exams/${exam.id}/download`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: kind }),
    });
    if (res.ok) {
      const data = await res.json();
      setExam({ ...exam, download_count: data.download_count });
      awardXp(10, 'Tải tài liệu học tập', 'download');
      const url = data.download_url as string;
      const target = url.includes('?') ? `${url}&download=1` : `${url}?download=1`;
      window.open(target, '_blank', 'noopener,noreferrer');
    } else {
      const j = await res.json();
      alert(j.error || 'Chưa thể tải đề thi này.');
    }
  };

  const handleToggleFavorite = async () => {
    if (!exam) return;
    if (!user) {
      window.location.href = '/login';
      return;
    }
    const res = await fetch(`/api/exams/${exam.id}/favorite`, { method: 'POST' });
    if (res.ok) {
      const j = await res.json();
      setExam({ ...exam, is_favorited: j.is_favorited });
    }
  };

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exam || !commentText.trim()) return;
    setSubmittingComment(true);
    try {
      const res = await fetch(`/api/exams/${exam.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: commentText.trim() }),
      });
      if (res.ok) {
        const j = await res.json();
        setComments((prev) => [j.data, ...prev]);
        setCommentText('');
      } else {
        const j = await res.json();
        alert(j.error || 'Không thể gửi bình luận.');
      }
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    const res = await fetch(`/api/comments/${commentId}`, { method: 'DELETE' });
    if (res.ok) {
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
        Đang tải thông tin đề thi...
      </div>
    );
  }

  if (error || !exam) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="ptit-card rounded-xl p-10">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
            Không thể hiển thị đề thi
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            {error || 'Đề thi không tồn tại hoặc đang chờ duyệt.'}
          </p>
          <Link href="/exams" className="ptit-btn-primary mt-6 inline-block px-5 py-2 text-sm">
            Quay lại kho đề thi
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        href="/exams"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
        style={{ color: 'var(--color-primary)' }}
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại kho đề thi
      </Link>

      {/* Metadata Header Card */}
      <div className="ptit-card mb-6 rounded-xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {exam.subject?.subject_code && (
                <span
                  className="rounded px-2.5 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                >
                  {exam.subject.subject_code}
                </span>
              )}
              <span
                className="rounded border px-2.5 py-0.5 text-xs font-semibold"
                style={{
                  borderColor: 'var(--color-border-strong)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {exam.exam_type}
              </span>
              {exam.answer_file_url && (
                <span className="badge-approved inline-flex items-center gap-1 rounded px-2.5 py-0.5 text-xs font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Có đáp án
                </span>
              )}
              <span
                className={`rounded px-2.5 py-0.5 text-xs font-bold ${
                  exam.approval_status === 'approved'
                    ? 'badge-approved'
                    : exam.approval_status === 'pending'
                    ? 'badge-pending'
                    : 'badge-rejected'
                }`}
              >
                {APPROVAL_STATUS_LABELS[exam.approval_status]}
              </span>
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
              {exam.title}
            </h1>

            <div
              className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <span>
                <strong>Môn học:</strong> {exam.subject?.name} ({exam.subject?.credits} tín chỉ)
              </span>
              <span>
                <strong>Khoa:</strong> {exam.subject?.faculty?.name}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {exam.academic_year} • {exam.semester}
              </span>
              <span className="inline-flex items-center gap-1">
                <Download className="h-4 w-4" />
                {exam.download_count} lượt tải
              </span>
              <span className="inline-flex items-center gap-1">
                <UserIcon className="h-4 w-4" />
                Đăng bởi: {exam.uploader?.full_name || 'Sinh viên PTIT'}
              </span>
              <span>
                <strong>Nguồn:</strong> {STORAGE_PROVIDER_LABELS[exam.storage_provider]}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleFavorite}
              className="ptit-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-sm"
              style={
                exam.is_favorited
                  ? {
                      borderColor: 'var(--color-primary)',
                      color: 'var(--color-primary)',
                      backgroundColor: 'var(--color-primary-soft)',
                    }
                  : undefined
              }
            >
              <Bookmark className="h-4 w-4" fill={exam.is_favorited ? 'currentColor' : 'none'} />
              {exam.is_favorited ? 'Đã lưu' : 'Lưu đề thi'}
            </button>

            <button
              type="button"
              onClick={() => void handleDownload('exam')}
              disabled={exam.approval_status !== 'approved'}
              className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm"
            >
              <Download className="h-4 w-4" />
              Tải đề thi
            </button>
          </div>
        </div>
      </div>

      {/* Inline PDF Viewer */}
      <div className="mb-6 sm:mb-8">
        <PdfViewer
          title={`${exam.subject?.subject_code ?? ''} — ${exam.title}`}
          fileUrl={exam.file_url}
          answerFileUrl={exam.answer_file_url}
          onDownload={(kind) => void handleDownload(kind)}
          heightClass="h-[72vh] min-h-[460px] sm:h-[680px]"
        />
      </div>

      {/* Comments & Accuracy Feedback */}
      <section className="ptit-card rounded-xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <MessageSquare className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
          <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
            Bình luận &amp; Đánh giá độ chính xác ({comments.length})
          </h2>
        </div>

        {user ? (
          <form onSubmit={handlePostComment} className="mb-6 flex flex-col gap-3 sm:flex-row">
            <textarea
              rows={2}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Chia sẻ nhận xét về đề thi, bổ sung lời giải hoặc báo lỗi câu hỏi..."
              className="ptit-input flex-1 text-sm"
              required
            />
            <button
              type="submit"
              disabled={submittingComment}
              className="ptit-btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm sm:self-end"
            >
              <Send className="h-4 w-4" />
              Gửi bình luận
            </button>
          </form>
        ) : (
          <div
            className="mb-6 rounded-lg border p-4 text-sm"
            style={{
              backgroundColor: 'var(--color-surface-muted)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}
          >
            Vui lòng{' '}
            <Link href="/login" className="font-bold underline" style={{ color: 'var(--color-primary)' }}>
              đăng nhập bằng email PTIT
            </Link>{' '}
            để gửi bình luận và đánh giá độ chính xác của đề thi.
          </div>
        )}

        {comments.length === 0 ? (
          <p className="py-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ góp ý cho đề thi này.
          </p>
        ) : (
          <div className="space-y-4">
            {[...comments]
              .sort((a, b) => (upvotes[b.id]?.count ?? 0) - (upvotes[a.id]?.count ?? 0))
              .map((cmt, idx) => {
              const canDelete = user && (user.id === cmt.user_id || user.role === 'admin');
              const vote = upvotes[cmt.id] ?? { count: 0, voted: false };
              const isTopHelpful = idx === 0 && vote.count > 0;
              return (
                <div
                  key={cmt.id}
                  className="rounded-lg border p-4"
                  style={{
                    borderColor: isTopHelpful ? 'var(--color-primary)' : 'var(--color-border)',
                    backgroundColor: 'var(--color-bg)',
                  }}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold" style={{ color: 'var(--color-text)' }}>
                        {cmt.user?.full_name || 'Sinh viên PTIT'}
                      </span>
                      {cmt.user?.student_id && (
                        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                          ({cmt.user.student_id})
                        </span>
                      )}
                      {cmt.user?.role === 'admin' && (
                        <span
                          className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                          style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                        >
                          Admin
                        </span>
                      )}
                      {isTopHelpful && (
                        <span className="badge-approved rounded px-1.5 py-0.5 text-[10px] font-bold">
                          Top hữu ích
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      <button
                        type="button"
                        onClick={() => toggleUpvote(cmt.id)}
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-bold transition-colors"
                        style={{
                          borderColor: vote.voted ? 'var(--color-primary)' : 'var(--color-border-strong)',
                          backgroundColor: vote.voted ? 'var(--color-primary-soft)' : 'transparent',
                          color: vote.voted ? 'var(--color-primary)' : 'var(--color-text-muted)',
                        }}
                      >
                        <ThumbsUp className="h-3 w-3" />
                        Hữu ích{vote.count > 0 ? ` (${vote.count})` : ''}
                      </button>
                      <span>{new Date(cmt.created_at).toLocaleDateString('vi-VN')}</span>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => void handleDeleteComment(cmt.id)}
                          aria-label="Xóa bình luận"
                          className="hover:text-[var(--color-primary)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    {cmt.content}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
