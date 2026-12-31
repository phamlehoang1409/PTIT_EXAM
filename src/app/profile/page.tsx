'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Save,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import type { Faculty } from '@/types/database';

export default function ProfilePage() {
  const { user, loading: authLoading, refreshSession } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [uploadingAvatar, setUploadingAvatar] = useState(false);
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
      setAvatarUrl(user.avatar_url || null);
    }
  }, [user]);

  const handleAvatarFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);

    if (file.size > 5 * 1024 * 1024) {
      setFeedback({ type: 'error', message: 'Ảnh đại diện phải nhỏ hơn 5MB.' });
      return;
    }
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setFeedback({ type: 'error', message: 'Chỉ hỗ trợ ảnh định dạng PNG, JPG hoặc WEBP.' });
      return;
    }

    setUploadingAvatar(true);
    try {
      const fd = new FormData();
      fd.append('avatar', file);
      const res = await fetch('/api/profile/avatar', { method: 'POST', body: fd });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: json.error || 'Tải ảnh đại diện thất bại.' });
        return;
      }
      setAvatarUrl(json.avatar_url);
      await refreshSession();
      setFeedback({ type: 'success', message: json.message });
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemoveAvatar = async () => {
    setFeedback(null);
    setSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatar_url: null }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: json.error || 'Không thể gỡ ảnh đại diện.' });
        return;
      }
      setAvatarUrl(null);
      await refreshSession();
      setFeedback({ type: 'success', message: 'Đã gỡ ảnh đại diện.' });
    } finally {
      setSaving(false);
    }
  };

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
        setFeedback({ type: 'error', message: json.error || 'Không thể cập nhật hồ sơ.' });
        return;
      }
      await refreshSession();
      setFeedback({ type: 'success', message: json.message });
    } finally {
      setSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
        Đang tải thông tin hồ sơ...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="ptit-card rounded-2xl p-10">
          <UserCircle2 className="mx-auto mb-3 h-12 w-12" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            Đăng nhập để quản lý hồ sơ
          </h1>
          <Link href="/login" className="ptit-btn-primary mt-5 inline-block px-6 py-2.5 text-sm">
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
          Hồ sơ cá nhân PTIT
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Cập nhật ảnh đại diện (avatar), họ tên, mã sinh viên và ngành đào tạo của bạn.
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

      {/* Avatar Card */}
      <div className="ptit-card mb-6 rounded-xl p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2" style={{ borderColor: 'var(--color-primary)' }}>
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={user.full_name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center"
                style={{
                  backgroundColor: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                }}
              >
                <UserCircle2 className="h-14 w-14" />
              </div>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
              {user.full_name}
            </div>
            <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              {user.email}
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleAvatarFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={() => fileInputRef.current?.click()}
                className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
              >
                <Camera className="h-4 w-4" />
                {uploadingAvatar ? 'Đang tải ảnh lên...' : 'Đổi ảnh đại diện'}
              </button>
              {avatarUrl && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleRemoveAvatar()}
                  className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-2 text-xs"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Gỡ ảnh
                </button>
              )}
            </div>
            <p className="mt-2 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              Hỗ trợ PNG, JPG hoặc WEBP (tối đa 5MB).
            </p>
          </div>
        </div>
      </div>

      {/* Info Form */}
      <form onSubmit={handleSaveProfile} className="ptit-card space-y-4 rounded-xl p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Họ và tên *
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
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            Khoa / Ngành đào tạo PTIT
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

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="ptit-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}
