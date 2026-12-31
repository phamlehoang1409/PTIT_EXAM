'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, Eye, EyeOff, MailCheck, RefreshCw, UserPlus } from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Email confirmation resend cooldown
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
          `Hệ thống đã gửi email xác nhận tới ${email.trim().toLowerCase()}. Vui lòng mở hộp thư và bấm liên kết kích hoạt để hoàn tất đăng ký.`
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
          <div className="space-y-4">
            <div
              className="rounded-xl border p-5 text-center text-sm"
              style={{
                backgroundColor: 'var(--color-surface-muted)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-secondary)',
              }}
            >
              <MailCheck
                className="mx-auto mb-2.5 h-10 w-10"
                style={{ color: 'var(--color-primary)' }}
              />
              <div className="font-bold" style={{ color: 'var(--color-text)' }}>
                Vui lòng kiểm tra email sinh viên PTIT của bạn
              </div>
              <div className="mt-1 break-all font-bold" style={{ color: 'var(--color-primary)' }}>
                {email.trim().toLowerCase()}
              </div>
              <ol className="mt-4 space-y-1.5 text-left text-xs leading-relaxed">
                <li>1. Mở hộp thư đến của email PTIT (kiểm tra thêm mục <strong>Spam / Thư rác</strong> nếu chưa thấy).</li>
                <li>2. Bấm vào nút/liên kết <strong>Confirm your mail</strong> trong email xác nhận.</li>
                <li>3. Tài khoản sẽ tự động kích hoạt và chuyển thẳng vào kho đề thi <strong>PTIT Exam Hub</strong>.</li>
              </ol>
            </div>

            <Link
              href="/login"
              className="ptit-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
            >
              <CheckCircle2 className="h-4 w-4" />
              Tôi đã xác nhận — Đăng nhập ngay
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <button
                type="button"
                disabled={cooldown > 0 || submitting}
                onClick={() => void handleResendOtp()}
                className="inline-flex items-center gap-1 font-bold hover:underline disabled:opacity-50"
                style={{ color: 'var(--color-primary)' }}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {cooldown > 0 ? `Gửi lại email sau ${cooldown}s` : 'Gửi lại email xác nhận'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('form');
                }}
                className="font-semibold hover:underline"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Đổi email khác
              </button>
            </div>
          </div>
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
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password)
                        setFieldErrors((p) => ({ ...p, password: undefined }));
                    }}
                    placeholder="VD: Ptit@2026"
                    className="ptit-input w-full pr-10"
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
                {fieldErrors.password && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.password}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Xác nhận mật khẩu *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (fieldErrors.confirmPassword)
                        setFieldErrors((p) => ({ ...p, confirmPassword: undefined }));
                    }}
                    placeholder="Nhập lại mật khẩu"
                    className="ptit-input w-full pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Ẩn mật khẩu xác nhận' : 'Hiện mật khẩu xác nhận'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 transition-colors hover:bg-[var(--color-surface-muted)]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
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
              {submitting ? 'Đang gửi email xác nhận...' : 'Đăng ký & Gửi email xác nhận'}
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
