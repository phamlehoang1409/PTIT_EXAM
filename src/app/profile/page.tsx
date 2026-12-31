'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  CheckCircle2,
  Save,
  UserCircle2,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import type { Faculty } from '@/types/database';

export default function ProfilePage() {
  const { user, loading: authLoading, refreshSession } = useAuth();

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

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
          <select
            value={facultyId}
            onChange={(e) => setFacultyId(e.target.value)}
            className="ptit-input w-full text-sm"
          >
            <option value="">-- Chọn ngành học --</option>
            {faculties.map((f) => (
              <option key={f.id} value={f.id}>
                {f.code} — {f.name}
              </option>
            ))}
          </select>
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
    </div>
  );
}
