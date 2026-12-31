'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AlertCircle, Eye, EyeOff, Lock, Mail, LogIn } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { APP_NAME, INSTITUTE_NAME } from '@/lib/constants';
import { ptitEmailSchema } from '@/lib/validation';

export default function LoginPage() {
  const router = useRouter();
  const { refreshSession, demoMode, supabaseConfigured } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const emailCheck = ptitEmailSchema.safeParse(email);
    if (!emailCheck.success) {
      setError(emailCheck.error.issues[0]?.message || 'Email không thuộc tên miền PTIT.');
      return;
    }
    if (!password) {
      setError('Vui lòng nhập mật khẩu.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Đăng nhập thất bại.');
        return;
      }
      await refreshSession();
      if (json.user?.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/exams');
      }
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleOAuth = async () => {
    setError('');
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/api/auth/callback`,
          queryParams: {
            hd: 'stu.ptit.edu.vn',
          },
        },
      });
      if (oauthError) setError(oauthError.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Chưa cấu hình Google OAuth trên Supabase.');
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
      <div className="ptit-card rounded-2xl p-8">
        <div className="mb-6 text-center">
          <Image
            src="/ptit-logo.png"
            alt="Logo Học viện Công nghệ Bưu chính Viễn thông"
            width={72}
            height={72}
            className="mx-auto mb-3 rounded-full object-contain"
            priority
          />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
            Đăng nhập {APP_NAME}
          </h1>
          <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
            {INSTITUTE_NAME}
          </p>
        </div>

        {error && (
          <div className="badge-rejected mb-4 flex items-start gap-2 rounded-lg p-3 text-sm font-semibold">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Email PTIT
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mssv@stu.ptit.edu.vn"
                className="ptit-input w-full pl-9"
              />
            </div>
            <p className="mt-1 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              Bắt buộc tên miền <strong>@stu.ptit.edu.vn</strong> hoặc <strong>@ptit.edu.vn</strong>
            </p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              Mật khẩu
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
                className="ptit-input w-full pl-9 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 transition-colors hover:bg-[var(--color-surface-muted)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="ptit-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
          >
            <LogIn className="h-4 w-4" />
            {submitting ? 'Đang xác thực...' : 'Đăng nhập'}
          </button>
        </form>

        {supabaseConfigured && (
          <div className="mt-4">
            <div className="relative my-4 flex items-center justify-center">
              <div className="w-full border-t" style={{ borderColor: 'var(--color-border)' }} />
              <span
                className="absolute px-2 text-xs"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-text-muted)',
                }}
              >
                hoặc
              </span>
            </div>
            <button
              type="button"
              onClick={() => void handleGoogleOAuth()}
              className="ptit-btn-secondary w-full py-2.5 text-sm"
            >
              Đăng nhập bằng Google PTIT (@stu.ptit.edu.vn)
            </button>
          </div>
        )}

        {demoMode && (
          <div
            className="mt-6 rounded-xl border p-3.5 text-xs"
            style={{
              backgroundColor: 'var(--color-surface-muted)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}
          >
            <div className="mb-2 font-bold" style={{ color: 'var(--color-text)' }}>
              Tài khoản thử nghiệm (Chế độ Demo):
            </div>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setEmail('anhth.b22cn045@stu.ptit.edu.vn');
                  setPassword('Student@PTIT2026');
                }}
                className="block w-full rounded border px-2.5 py-1.5 text-left hover:border-[var(--color-primary)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <strong>Sinh viên:</strong> anhth.b22cn045@stu.ptit.edu.vn
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@ptit.edu.vn');
                  setPassword('Admin@PTIT2026');
                }}
                className="block w-full rounded border px-2.5 py-1.5 text-left hover:border-[var(--color-primary)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <strong>Quản trị viên (Admin):</strong> admin@ptit.edu.vn
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          Chưa có tài khoản PTIT Exam Hub?{' '}
          <Link href="/register" className="font-bold hover:underline" style={{ color: 'var(--color-primary)' }}>
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
