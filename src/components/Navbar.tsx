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
  UserCircle2,
} from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useAuth } from './AuthProvider';
import { APP_NAME } from '@/lib/constants';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, mounted } = useTheme();
  const { user, logout, demoMode } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Trang chủ' },
    { href: '/exams', label: 'Kho đề thi' },
    { href: '/practice', label: 'Thi thử' },
    { href: '/subjects', label: 'Môn học' },
    { href: '/sources', label: 'Nguồn đề' },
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

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Image
            src="/ptit-logo.png"
            alt="Logo Học viện Công nghệ Bưu chính Viễn thông"
            width={42}
            height={42}
            className="h-10 w-10 rounded-full object-contain"
            priority
          />
          <div className="leading-tight">
            <div
              className="text-lg font-bold tracking-tight"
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
        <div className="flex items-center gap-2">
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
                  title="Cập nhật hồ sơ & ảnh đại diện"
                  className="flex items-center gap-2 rounded-full border px-2.5 py-1 text-sm transition-colors hover:border-[var(--color-primary)]"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                  }}
                >
                  {user.avatar_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.avatar_url}
                      alt={user.full_name}
                      className="h-6 w-6 rounded-full border object-cover"
                      style={{ borderColor: 'var(--color-primary)' }}
                    />
                  ) : (
                    <UserCircle2 className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
                  )}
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
                    {user.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.avatar_url}
                        alt={user.full_name}
                        className="h-9 w-9 shrink-0 rounded-full border object-cover"
                        style={{ borderColor: 'var(--color-primary)' }}
                      />
                    ) : (
                      <UserCircle2 className="h-8 w-8 shrink-0" style={{ color: 'var(--color-primary)' }} />
                    )}
                    <div className="min-w-0">
                      <div className="truncate font-bold" style={{ color: 'var(--color-text)' }}>
                        {user.full_name}
                      </div>
                      <div className="truncate text-xs" style={{ color: 'var(--color-primary)' }}>
                        Cập nhật hồ sơ &amp; avatar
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
  );
}
