'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  Upload,
  Bookmark,
  BookOpen,
  Flame,
  UserCircle2,
  Home,
  FileText,
  FileCheck2,
} from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useAuth } from './AuthProvider';
import { useGamification } from './GamificationProvider';
import { APP_NAME } from '@/lib/constants';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, mounted } = useTheme();
  const { user, logout, demoMode } = useAuth();
  const { level, streak, isActiveToday, xp, progressPercent, rankTitle } = useGamification();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [streakOpen, setStreakOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Trang chủ' },
    { href: '/exams', label: 'Kho đề thi' },
    { href: '/practice', label: 'Thi thử' },
    { href: '/tools', label: 'Tiện ích' },
    { href: '/contribute', label: 'Đóng góp' },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <>
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 96%, transparent)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Top institutional bar */}
      <div className="ptit-topbar text-[11px] font-semibold tracking-wide sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1 sm:px-6">
          <span className="truncate">Học viện Công nghệ Bưu chính Viễn thông (PTIT)</span>
          <span className="hidden shrink-0 sm:inline">
            {demoMode
              ? 'Chế độ xem trước Demo'
              : 'Xác thực email @stu.ptit.edu.vn & @ptit.edu.vn'}
          </span>
        </div>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 transition-opacity hover:opacity-90 sm:shrink-0 sm:gap-3"
        >
          <Image
            src="/ptit-logo.png"
            alt="Logo Học viện Công nghệ Bưu chính Viễn thông"
            width={42}
            height={42}
            className="h-8 w-8 shrink-0 rounded-full object-contain sm:h-10 sm:w-10"
            priority
          />
          <div className="min-w-0 leading-tight">
            <div
              className="truncate text-base font-bold tracking-tight sm:text-lg"
              style={{ color: 'var(--color-primary)' }}
            >
              {APP_NAME}
            </div>
            <div
              className="hidden text-[11px] font-semibold uppercase tracking-wider sm:block"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Kho lưu trữ đề thi học phần
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              onClick={() => setMobileOpen(false)}
              className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold transition-colors lg:px-3 lg:text-[15px]"
              style={{
                color: isActive(item.href) ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                backgroundColor: isActive(item.href) ? 'var(--color-primary-soft)' : 'transparent',
              }}
            >
              {item.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/favorites"
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold transition-colors lg:px-3 lg:text-[15px]"
              style={{
                color: isActive('/favorites')
                  ? 'var(--color-primary)'
                  : 'var(--color-text-secondary)',
                backgroundColor: isActive('/favorites')
                  ? 'var(--color-primary-soft)'
                  : 'transparent',
              }}
            >
              <Bookmark className="h-4 w-4 shrink-0" />
              Đã lưu
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link
              href="/admin"
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-bold transition-colors lg:px-3 lg:text-[15px]"
              style={{
                color: isActive('/admin') ? '#FFFFFF' : 'var(--color-primary)',
                backgroundColor: isActive('/admin')
                  ? 'var(--color-primary)'
                  : 'var(--color-primary-soft)',
              }}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Quản trị
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Flame Streak & Level Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setStreakOpen((p) => !p)}
              title={`Chuỗi học ${streak} ngày • Level ${level} (${rankTitle})`}
              className="flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-bold transition-colors"
              style={{
                backgroundColor: isActiveToday
                  ? 'rgba(249, 115, 22, 0.14)'
                  : 'var(--color-surface-muted)',
                borderColor: isActiveToday
                  ? 'rgba(249, 115, 22, 0.5)'
                  : 'var(--color-border-strong)',
                color: isActiveToday ? '#ea580c' : 'var(--color-text-muted)',
              }}
            >
              <Flame
                className={`h-4 w-4 ${isActiveToday ? 'animate-pulse text-orange-500' : ''}`}
                fill={isActiveToday ? 'currentColor' : 'none'}
              />
              <span>{streak}</span>
              <span
                className="hidden rounded px-1.5 py-0.5 text-[10px] sm:inline"
                style={{
                  backgroundColor: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                }}
              >
                Lv.{level}
              </span>
            </button>

            {streakOpen && (
              <div
                className="ptit-card absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl p-4 shadow-elevated"
                onMouseLeave={() => setStreakOpen(false)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold" style={{ color: isActiveToday ? '#ea580c' : 'var(--color-text)' }}>
                    <Flame
                      className={`h-5 w-5 ${isActiveToday ? 'text-orange-500' : ''}`}
                      fill={isActiveToday ? 'currentColor' : 'none'}
                    />
                    Chuỗi {streak} ngày
                  </div>
                  <span
                    className="rounded px-2 py-0.5 text-xs font-bold"
                    style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                  >
                    Lv.{level}
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                  Danh hiệu: {rankTitle}
                </div>
                <div
                  className="mt-3 h-2 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--color-surface-muted)' }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${progressPercent}%`,
                      background: 'linear-gradient(90deg, #f97316 0%, var(--color-primary) 100%)',
                    }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  <span>{xp} XP tổng</span>
                  <span>{100 - progressPercent} XP lên cấp</span>
                </div>
                <div
                  className="mt-3 border-t pt-2 text-[11px] leading-relaxed"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                >
                  {isActiveToday
                    ? 'Hôm nay bạn đã thắp sáng ngọn lửa học tập!'
                    : 'Tải 1 tài liệu (+10 XP) hoặc thi thử / giải code để thắp lửa hôm nay.'}
                </div>
                <Link
                  href="/shop"
                  onClick={() => setStreakOpen(false)}
                  className="ptit-btn-primary mt-3 block w-full py-1.5 text-center text-xs"
                >
                  Cửa hàng Xu &amp; Đua top
                </Link>
              </div>
            )}
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === 'dark'
                ? 'Chuyển sang chế độ sáng'
                : 'Chuyển sang chế độ tối'
            }
            data-testid="theme-toggle"
            className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors"
            style={{
              backgroundColor: 'var(--color-surface-muted)',
              borderColor: 'var(--color-border-strong)',
              color: 'var(--color-text)',
            }}
          >
            {mounted && theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline">Sáng</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
                <span className="hidden sm:inline">Tối</span>
              </>
            )}
          </button>

          {/* Auth Controls (Desktop) */}
          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <div className="flex items-center gap-2 pl-1">
                <Link
                  href="/profile"
                  title="Thông tin tài khoản"
                  className="flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-[var(--color-primary)]"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                  }}
                >
                  <UserCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                  <span className="max-w-[130px] truncate font-bold">{user.full_name}</span>
                  <span
                    className="rounded px-1.5 py-0.5 text-[11px] font-bold uppercase"
                    style={{
                      backgroundColor:
                        user.role === 'admin'
                          ? 'var(--color-primary)'
                          : 'var(--color-primary-soft)',
                      color: user.role === 'admin' ? '#FFFFFF' : 'var(--color-primary)',
                    }}
                  >
                    {user.role === 'admin' ? 'Admin' : 'SV'}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Đăng xuất"
                  aria-label="Đăng xuất"
                  className="ptit-btn-secondary flex items-center gap-1 px-2.5 py-1.5 text-sm"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" className="ptit-btn-secondary px-3.5 py-1.5 text-sm">
                  Đăng nhập
                </Link>
                <Link href="/register" className="ptit-btn-primary px-3.5 py-1.5 text-sm">
                  Đăng ký
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="rounded-md border p-2 md:hidden"
            style={{
              borderColor: 'var(--color-border-strong)',
              color: 'var(--color-text)',
            }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-4 md:hidden"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-semibold"
                style={{
                  color: isActive(item.href) ? 'var(--color-primary)' : 'var(--color-text)',
                  backgroundColor: isActive(item.href) ? 'var(--color-primary-soft)' : 'transparent',
                }}
              >
                {item.href === '/contribute' && <Upload className="h-4 w-4" />}
                {item.href === '/subjects' && <BookOpen className="h-4 w-4" />}
                {item.label}
              </Link>
            ))}
            {user && (
              <Link
                href="/favorites"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-semibold"
                style={{ color: 'var(--color-text)' }}
              >
                <Bookmark className="h-4 w-4" />
                Đề thi đã lưu
              </Link>
            )}
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              <Flame className="h-4 w-4 text-orange-500" />
              Cửa hàng Xu &amp; Đua top
            </Link>
            <Link
              href="/feedback"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              <BookOpen className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
              Đóng góp ý kiến
            </Link>
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-bold"
                style={{
                  color: 'var(--color-primary)',
                  backgroundColor: 'var(--color-primary-soft)',
                }}
              >
                <ShieldCheck className="h-4 w-4" />
                Trang Quản trị (Admin)
              </Link>
            )}

            <div
              className="mt-3 border-t pt-3"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {user ? (
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <UserCircle2 className="h-8 w-8 shrink-0" style={{ color: 'var(--color-primary)' }} />
                    <div className="min-w-0">
                      <div className="truncate font-bold" style={{ color: 'var(--color-text)' }}>
                        {user.full_name}
                      </div>
                      <div className="truncate text-xs" style={{ color: 'var(--color-primary)' }}>
                        Thông tin tài khoản
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="ptit-btn-secondary flex items-center gap-1.5 px-3 py-1.5 text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="ptit-btn-secondary py-2 text-center text-sm"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="ptit-btn-primary py-2 text-center text-sm"
                  >
                    Đăng ký
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>

    {/* Mobile Bottom Navigation Bar (outside header so fixed works properly) */}
    <nav
      aria-label="Điều hướng nhanh trên điện thoại"
      className="fixed inset-x-0 bottom-0 z-40 border-t md:hidden"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 97%, transparent)',
        borderColor: 'var(--color-border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="grid grid-cols-5 px-1 py-1.5">
        {[
          { href: '/', label: 'Trang chủ', icon: Home },
          { href: '/exams', label: 'Kho đề', icon: FileText },
          { href: '/practice', label: 'Thi thử', icon: FileCheck2 },
          { href: '/contribute', label: 'Đóng góp', icon: Upload },
          { href: user ? '/profile' : '/login', label: 'Cá nhân', icon: UserCircle2 },
        ].map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[10px] font-bold transition-colors"
              style={{
                color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
                backgroundColor: active ? 'var(--color-primary-soft)' : 'transparent',
              }}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
    </>
  );
}
