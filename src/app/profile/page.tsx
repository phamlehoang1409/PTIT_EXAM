'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Code2,
  FileCheck2,
  Save,
  UserCircle2,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { CustomSelect } from '@/components/CustomSelect';
import { loadPracticeHistory, type PracticeHistoryItem } from '@/lib/practice-history';
import type { Faculty } from '@/types/database';

export default function ProfilePage() {
  const { user, loading: authLoading, refreshSession } = useAuth();

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [saving, setSaving] = useState(false);
  const [history, setHistory] = useState<PracticeHistoryItem[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  useEffect(() => {
    setHistory(loadPracticeHistory());
  }, []);

  useEffect(() => {
    void (async () => {
      const res = await fetch('/api/faculties');
      if (res.ok) setFaculties((await res.json()).data ?? []);
    })();
  }, []);

  useEffect(() => {
    if (user) {
      setFullName(user.full_name || '');
      setStudentId(user.student_id || '');
      setFacultyId(user.faculty_id || '');
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          student_id: studentId.trim().toUpperCase(),
          faculty_id: facultyId || null,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: json.error || 'Không thể cập nhật thông tin.' });
        return;
      }
      await refreshSession();
      setFeedback({ type: 'success', message: 'Đã lưu thông tin cá nhân.' });
    } finally {
      setSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
        Đang tải thông tin tài khoản...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="ptit-card rounded-2xl p-10">
          <UserCircle2 className="mx-auto mb-3 h-12 w-12" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            Đăng nhập để xem tài khoản
          </h1>
          <Link href="/login" className="ptit-btn-primary mt-5 inline-block px-6 py-2.5 text-sm">
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
          Thông tin tài khoản
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {user.email}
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

      <form onSubmit={handleSaveProfile} className="ptit-card space-y-4 rounded-2xl p-6">
        <div>
          <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Họ và tên
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="ptit-input w-full"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Mã sinh viên / GV
          </label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value.toUpperCase())}
            placeholder="B22DCCN045"
            className="ptit-input w-full uppercase"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Khoa / Ngành học
          </label>
          <CustomSelect
            value={facultyId}
            onChange={(val) => setFacultyId(val)}
            placeholder="-- Chọn ngành học --"
            searchPlaceholder="Tìm tên hoặc mã khoa..."
            options={[
              { value: '', label: '-- Chọn ngành học --' },
              ...faculties.map((f) => ({ value: f.id, label: `${f.code} — ${f.name}` })),
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <Link href="/favorites" className="ptit-btn-secondary px-4 py-2 text-sm">
            Đề thi đã lưu
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="ptit-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Đang lưu...' : 'Lưu thông tin'}
          </button>
        </div>
      </form>

      {/* Practice History & Weakness Analysis */}
      {(() => {
        const quizzes = history.filter((h) => h.kind === 'quiz');
        const judges = history.filter((h) => h.kind === 'judge');
        const avgQuiz =
          quizzes.length > 0
            ? (quizzes.reduce((s, q) => s + q.score10, 0) / quizzes.length).toFixed(2)
            : null;
        const acCount = judges.filter((j) => j.verdict === 'AC').length;
        const acRate = judges.length > 0 ? Math.round((acCount / judges.length) * 100) : null;

        // Find weakest subject from quizzes (< 6.5)
        const subjectMap: Record<string, { sum: number; cnt: number }> = {};
        for (const q of quizzes) {
          for (const subj of q.subjects) {
            if (!subjectMap[subj]) subjectMap[subj] = { sum: 0, cnt: 0 };
            subjectMap[subj].sum += q.score10;
            subjectMap[subj].cnt += 1;
          }
        }
        const weakSubjects = Object.entries(subjectMap)
          .map(([code, v]) => ({ code, avg: v.sum / v.cnt }))
          .filter((s) => s.avg < 6.5)
          .sort((a, b) => a.avg - b.avg);

        return (
          <section className="ptit-card mt-6 space-y-4 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
                <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                  Lịch sử làm bài &amp; Phân tích điểm yếu
                </h2>
              </div>
              <Link
                href="/practice"
                className="text-xs font-bold hover:underline"
                style={{ color: 'var(--color-primary)' }}
              >
                Luyện ngay →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--color-surface-muted)' }}>
                <div className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                  {quizzes.length}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  Đề đã thi
                </div>
              </div>
              <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--color-surface-muted)' }}>
                <div className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                  {avgQuiz ?? '—'}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  Điểm TB /10
                </div>
              </div>
              <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--color-surface-muted)' }}>
                <div className="text-lg font-bold text-emerald-500">
                  {acRate !== null ? `${acRate}%` : '—'}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  Tỉ lệ Code AC
                </div>
              </div>
            </div>

            {weakSubjects.length > 0 && (
              <div
                className="rounded-xl border p-3 text-xs"
                style={{
                  backgroundColor: 'var(--color-primary-soft)',
                  borderColor: 'var(--color-primary-border)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--color-primary)' }}>Môn cần ôn thêm:</strong>{' '}
                {weakSubjects.map((w) => `${w.code} (TB ${w.avg.toFixed(1)}đ)`).join(', ')}
              </div>
            )}

            {history.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Chưa có lịch sử làm bài. Hãy thử làm 1 đề trắc nghiệm hoặc giải 1 bài code ở mục Thi thử!
              </p>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {history.slice(0, 8).map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      {item.kind === 'quiz' ? (
                        <FileCheck2 className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                      ) : (
                        <Code2 className="h-4 w-4 shrink-0 text-sky-500" />
                      )}
                      <div className="min-w-0">
                        <div className="truncate font-bold" style={{ color: 'var(--color-text)' }}>
                          {item.kind === 'quiz'
                            ? `Thi thử (${item.subjects.join(', ')})`
                            : `${item.problemCode} — ${item.problemTitle}`}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                          {new Date(item.createdAt).toLocaleString('vi-VN')}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-bold ${
                        item.kind === 'quiz'
                          ? item.score10 >= 5
                            ? 'badge-approved'
                            : 'badge-rejected'
                          : item.verdict === 'AC'
                          ? 'badge-approved'
                          : 'badge-rejected'
                      }`}
                    >
                      {item.kind === 'quiz'
                        ? `${item.score10}/10 (${item.correct}/${item.total})`
                        : item.verdict}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })()}
    </div>
  );
}
