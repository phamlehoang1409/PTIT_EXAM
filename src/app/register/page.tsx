'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, MailCheck, RefreshCw, UserPlus } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { APP_NAME, INSTITUTE_NAME } from '@/lib/constants';
import {
  fullNameSchema,
  ptitEmailSchema,
  strongPasswordSchema,
  studentIdSchema,
} from '@/lib/validation';
import type { Faculty } from '@/types/database';

type FieldErrors = Partial<
  Record<'full_name' | 'student_id' | 'email' | 'password' | 'confirmPassword' | 'otp', string>
>;

export default function RegisterPage() {
  const router = useRouter();
  const { refreshSession } = useAuth();
  const [faculties, setFaculties] = useState<Faculty[]>([]);

  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // OTP state
  const [otpCode, setOtpCode] = useState('');
  const [cooldown, setCooldown] = useState(0);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    void (async () => {
      const res = await fetch('/api/faculties');
      if (res.ok) setFaculties((await res.json()).data ?? []);
    })();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const pwChecks = [
    { ok: password.length >= 8, label: 'Tối thiểu 8 ký tự' },
    { ok: /[A-Z]/.test(password), label: 'Có chữ in hoa (A-Z)' },
    { ok: /[a-z]/.test(password), label: 'Có chữ thường (a-z)' },
    { ok: /[0-9]/.test(password), label: 'Có chữ số (0-9)' },
    { ok: /[^A-Za-z0-9\s]/.test(password), label: 'Có ký tự đặc biệt (@, #, !...)' },
  ];

  const validateClientForm = (): boolean => {
    const errs: FieldErrors = {};
    const nameCheck = fullNameSchema.safeParse(fullName);
    if (!nameCheck.success) errs.full_name = nameCheck.error.issues[0]?.message;

    if (studentId.trim()) {
      const idCheck = studentIdSchema.safeParse(studentId);
      if (!idCheck.success) errs.student_id = idCheck.error.issues[0]?.message;
    }

    const emailCheck = ptitEmailSchema.safeParse(email);
    if (!emailCheck.success) errs.email = emailCheck.error.issues[0]?.message;

    const pwCheck = strongPasswordSchema.safeParse(password);
    if (!pwCheck.success) errs.password = pwCheck.error.issues[0]?.message;

    if (password !== confirmPassword) {
      errs.confirmPassword = 'Mật khẩu xác nhận không khớp.';
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateClientForm()) {
      setError('Vui lòng kiểm tra lại các trường thông tin được đánh dấu đỏ bên dưới.');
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
          email: email.trim().toLowerCase(),
          faculty_id: facultyId,
          password,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (Array.isArray(json.issues)) {
          const nextErrs: FieldErrors = {};
          json.issues.forEach((iss: { path?: string[]; message?: string }) => {
            const key = iss.path?.[0] as keyof FieldErrors | undefined;
            if (key && iss.message) nextErrs[key] = iss.message;
          });
          setFieldErrors(nextErrs);
        }
        setError(json.error || 'Đăng ký thất bại.');
        return;
      }

      if (json.requiresEmailConfirmation) {
        setStep('otp');
        setCooldown(60);
        setSuccess(
          `Hệ thống đã gửi mã xác nhận (6 chữ số) hoặc liên kết kích hoạt đến ${email.trim().toLowerCase()}. Vui lòng kiểm tra hộp thư (kể cả mục Spam/Thư rác).`
        );
        return;
      }

      await refreshSession();
      router.push('/exams');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const cleaned = otpCode.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setFieldErrors({ otp: 'Vui lòng nhập đủ 6 chữ số trong mã xác nhận.' });
      return;
    }
    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          token: cleaned,
          type: 'signup',
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Xác thực OTP thất bại.');
        return;
      }
      setSuccess(json.message);
      await refreshSession();
      setTimeout(() => {
        router.push('/exams');
        router.refresh();
      }, 900);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0) return;
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Không thể gửi lại mã.');
        return;
      }
      setCooldown(60);
      setSuccess(json.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col justify-center px-4 py-8 sm:py-14">
      <div className="ptit-card rounded-2xl p-5 sm:p-8">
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
            {step === 'otp' ? 'Xác nhận Email Sinh viên PTIT' : `Đăng ký tài khoản ${APP_NAME}`}
          </h1>
          <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
            {INSTITUTE_NAME} — Chỉ dành cho email @stu.ptit.edu.vn / @ptit.edu.vn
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

        {step === 'otp' ? (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div
              className="rounded-xl border p-4 text-center text-sm"
              style={{
                backgroundColor: 'var(--color-surface-muted)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-secondary)',
              }}
            >
              <MailCheck
                className="mx-auto mb-2 h-8 w-8"
                style={{ color: 'var(--color-primary)' }}
              />
              Mã xác nhận 6 số đã được gửi tới:
              <div className="mt-1 break-all font-bold" style={{ color: 'var(--color-text)' }}>
                {email.trim().toLowerCase()}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-center text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                Nhập mã xác nhận (6 chữ số)
              </label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                className="ptit-input w-full text-center text-2xl font-bold tracking-[0.5em]"
              />
              {fieldErrors.otp && (
                <p className="mt-1 text-center text-xs font-semibold text-red-600">
                  {fieldErrors.otp}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || otpCode.length !== 6}
              className="ptit-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
            >
              <CheckCircle2 className="h-4 w-4" />
              {submitting ? 'Đang xác minh...' : 'Xác nhận & Kích hoạt tài khoản'}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
              <button
                type="button"
                disabled={cooldown > 0 || submitting}
                onClick={() => void handleResendOtp()}
                className="inline-flex items-center gap-1 font-bold hover:underline disabled:opacity-50"
                style={{ color: 'var(--color-primary)' }}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {cooldown > 0 ? `Gửi lại mã sau ${cooldown}s` : 'Gửi lại mã xác nhận'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('form');
                  setOtpCode('');
                }}
                className="font-semibold hover:underline"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Đổi email khác
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Họ và tên *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.full_name) setFieldErrors((p) => ({ ...p, full_name: undefined }));
                  }}
                  placeholder="Nguyễn Văn An"
                  className="ptit-input w-full"
                />
                {fieldErrors.full_name && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.full_name}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Mã sinh viên (PTIT)
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value.toUpperCase());
                    if (fieldErrors.student_id)
                      setFieldErrors((p) => ({ ...p, student_id: undefined }));
                  }}
                  placeholder="B22DCCN045"
                  className="ptit-input w-full uppercase"
                />
                {fieldErrors.student_id && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.student_id}</p>
                )}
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
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="annv.b22cn001@stu.ptit.edu.vn"
                className="ptit-input w-full"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.email}</p>
              )}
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
                <option value="">-- Chọn ngành học của bạn --</option>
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
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password)
                      setFieldErrors((p) => ({ ...p, password: undefined }));
                  }}
                  placeholder="VD: Ptit@2026"
                  className="ptit-input w-full"
                />
                {fieldErrors.password && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.password}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Xác nhận mật khẩu *
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (fieldErrors.confirmPassword)
                      setFieldErrors((p) => ({ ...p, confirmPassword: undefined }));
                  }}
                  placeholder="Nhập lại mật khẩu"
                  className="ptit-input w-full"
                />
                {fieldErrors.confirmPassword && (
                  <p className="mt-1 text-xs font-semibold text-red-600">
                    {fieldErrors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            {/* Password strength checklist */}
            <div
              className="grid grid-cols-2 gap-1.5 rounded-lg border p-3 text-[11px]"
              style={{
                backgroundColor: 'var(--color-surface-muted)',
                borderColor: 'var(--color-border)',
              }}
            >
              {pwChecks.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-1.5 font-semibold"
                  style={{
                    color: item.ok ? 'var(--color-success-text)' : 'var(--color-text-muted)',
                  }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="ptit-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
            >
              <UserPlus className="h-4 w-4" />
              {submitting ? 'Đang gửi mã xác nhận...' : 'Đăng ký & Nhận mã OTP'}
            </button>
          </form>
        )}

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
