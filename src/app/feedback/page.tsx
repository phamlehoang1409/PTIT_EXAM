'use client';

import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageSquareHeart, Send } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { CustomSelect } from '@/components/CustomSelect';
import { useGamification } from '@/components/GamificationProvider';

interface FeedbackItem {
  id: string;
  author_name: string;
  category: string;
  content: string;
  status: 'pending' | 'reviewed';
  created_at: string;
}

const LOCAL_FEEDBACK_KEY = 'ptit-feedbacks-v1';

export default function FeedbackPage() {
  const { user } = useAuth();
  const { awardXp } = useGamification();

  const [category, setCategory] = useState('Góp ý tính năng');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );
  const [items, setItems] = useState<FeedbackItem[]>([]);

  useEffect(() => {
    void (async () => {
      let localList: FeedbackItem[] = [];
      try {
        const raw = window.localStorage.getItem(LOCAL_FEEDBACK_KEY);
        if (raw) localList = JSON.parse(raw);
      } catch {
        // ignore
      }
      try {
        const res = await fetch('/api/feedbacks', { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          const serverList: FeedbackItem[] = json.data ?? [];
          if (serverList.length > 0) {
            setItems(serverList);
            return;
          }
        }
      } catch {
        // ignore
      }
      setItems(localList);
    })();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          content: content.trim(),
          author_name: user ? user.full_name : authorName.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: json.error || 'Chưa gửi được góp ý.' });
        return;
      }

      const created = json.data as FeedbackItem | undefined;
      if (created) {
        setItems((prev) => {
          const next = [created, ...prev].slice(0, 30);
          try {
            window.localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
      setContent('');
      setFeedback({ type: 'success', message: json.message });
      awardXp(15, 'Đóng góp ý kiến cải thiện web');
    } catch {
      setFeedback({ type: 'error', message: 'Không thể kết nối máy chủ.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6">
        <div
          className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
          style={{
            backgroundColor: 'var(--color-primary-soft)',
            color: 'var(--color-primary)',
          }}
        >
          <MessageSquareHeart className="h-3.5 w-3.5" />
          Lắng nghe sinh viên PTIT
        </div>
        <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
          Đóng góp ý kiến &amp; Báo lỗi
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Đề xuất tính năng mới, yêu cầu thêm môn học/đề thi hoặc báo lỗi hiển thị (+15 XP).
        </p>
      </div>

      {feedback && (
        <div
          className={`mb-5 flex items-start gap-2 rounded-xl border p-3.5 text-sm font-semibold ${
            feedback.type === 'success' ? 'badge-approved' : 'badge-rejected'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="ptit-card space-y-4 rounded-2xl p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Loại góp ý *
            </label>
            <CustomSelect
              value={category}
              onChange={(val) => setCategory(val)}
              options={[
                { value: 'Góp ý tính năng', label: 'Góp ý tính năng mới' },
                { value: 'Yêu cầu môn học', label: 'Yêu cầu thêm môn / đề thi' },
                { value: 'Báo lỗi web', label: 'Báo lỗi hiển thị / kỹ thuật' },
                { value: 'Khác', label: 'Ý kiến khác' },
              ]}
            />
          </div>

          {!user && (
            <div>
              <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                Tên / Mã sinh viên (tùy chọn)
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="VD: Nguyễn Văn A - B24DCCN..."
                className="ptit-input w-full text-sm"
              />
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Nội dung chi tiết *
          </label>
          <textarea
            rows={4}
            required
            minLength={5}
            maxLength={1500}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Nhập ý kiến đóng góp, tên môn học bạn cần bổ sung hoặc mô tả lỗi gặp phải..."
            className="ptit-input w-full text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="ptit-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm"
          >
            <Send className="h-4 w-4" />
            {submitting ? 'Đang gửi...' : 'Gửi ý kiến'}
          </button>
        </div>
      </form>

      {items.length > 0 && (
        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
            Ý kiến đã gửi ({items.length})
          </h2>
          {items.map((item) => (
            <div key={item.id} className="ptit-card rounded-xl p-4">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="rounded px-2 py-0.5 font-bold"
                    style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}
                  >
                    {item.category}
                  </span>
                  <span className="font-bold" style={{ color: 'var(--color-text)' }}>
                    {item.author_name}
                  </span>
                </div>
                <span
                  className={`rounded px-2 py-0.5 font-bold ${
                    item.status === 'reviewed' ? 'badge-approved' : 'badge-pending'
                  }`}
                >
                  {item.status === 'reviewed' ? 'Đã tiếp nhận' : 'Chờ xem xét'}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {item.content}
              </p>
              <div className="mt-1.5 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                {new Date(item.created_at).toLocaleString('vi-VN')}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
