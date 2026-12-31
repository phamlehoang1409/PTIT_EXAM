'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, UserPlus } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { APP_NAME, INSTITUTE_NAME } from '@/lib/constants';
import type { Faculty } from '@/types/database';

export default function RegisterPage() {
  const router = useRouter();
  const { refreshSession } = useAuth();
  const [faculties, setFaculties] = useState<Faculty[]>([]);

  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    void (async () => {
      const res = await fetch('/api/faculties');
      if (res.ok) setFaculties((await res.json()).data ?? []);
    })();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          student_id: studentId.trim().toUpperCase(),
          email: email.trim(),
          faculty_id: facultyId,
          password,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Đăng ký thất bại.');
        return;
      }

      if (json.requiresEmailConfirmation) {
        setSuccess(json.message);
        return;
      }

      await refreshSession();
      router.push('/exams');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col justify-center px-4 py-10 sm:py-14">
      <div className="ptit-card rounded-2xl p-8">
        <div className="mb-6 text-center">
          <Image
            src="/ptit-logo.png"
            alt="Logo PTIT"
            width={68}
            height={68}
            className="mx-auto mb-3 rounded-full object-contain"
            priority
          />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
            Đăng ký tài khoản {APP_NAME}
          </h1>
          <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
            {INSTITUTE_NAME} — Chỉ dành cho email PTIT
          </p>
        </div>

        {error && (
          <div className="badge-rejected mb-4 flex items-start gap-2 rounded-lg p-3 text-sm font-semibold">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="badge-approved mb-4 flex items-start gap-2 rounded-lg p-3 text-sm font-semibold">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
                placeholder="Nguyễn Văn An"
                className="ptit-input w-full"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                Mã sinh viên
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="B22DCCN001"
                className="ptit-input w-full uppercase"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Email PTIT (@stu.ptit.edu.vn / @ptit.edu.vn) *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="annv.b22cn001@stu.ptit.edu.vn"
              className="ptit-input w-full"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Khoa / Viện đào tạo
            </label>
            <select
              value={facultyId}
              onChange={(e) => setFacultyId(e.target.value)}
              className="ptit-input w-full"
            >
              <option value="">-- Chọn khoa --</option>
              {faculties.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.code} — {f.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                Mật khẩu *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 8 ký tự"
                className="ptit-input w-full"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                Xác nhận mật khẩu *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu"
                className="ptit-input w-full"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="ptit-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
          >
            <UserPlus className="h-4 w-4" />
            {submitting ? 'Đang tạo tài khoản...' : 'Đăng ký tài khoản'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          Đã có tài khoản?{' '}
          <Link href="/login" className="font-bold hover:underline" style={{ color: 'var(--color-primary)' }}>
            Đăng nhập tại đây
          </Link>
        </p>
      </div>
    </div>
  );
}
