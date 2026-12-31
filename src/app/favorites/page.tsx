'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { ExamCard } from '@/components/ExamCard';
import type { ExamWithDetails } from '@/types/database';

export default function FavoritesPage() {
  const { user, loading: authLoading } = useAuth();
  const [exams, setExams] = useState<ExamWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch('/api/exams?favorites_only=true&limit=50', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        setExams(json.data ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void fetchFavorites();
  }, [fetchFavorites]);

  if (authLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
        Đang tải...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="ptit-card rounded-2xl p-10">
          <Bookmark className="mx-auto mb-3 h-10 w-10" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            Vui lòng đăng nhập
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Đăng nhập bằng tài khoản PTIT để xem lại các đề thi bạn đã lưu.
          </p>
          <Link href="/login" className="ptit-btn-primary mt-5 inline-block px-5 py-2 text-sm">
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
          Đề thi Yêu thích của bạn
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Danh sách bộ đề bạn đã đánh dấu để ôn tập nhanh trước kỳ thi.
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Đang tải danh sách yêu thích...
        </div>
      ) : exams.length === 0 ? (
        <div className="ptit-card rounded-xl py-16 text-center">
          <Bookmark className="mx-auto mb-3 h-10 w-10" style={{ color: 'var(--color-text-muted)' }} />
          <p className="font-bold" style={{ color: 'var(--color-text)' }}>
            Bạn chưa lưu đề thi nào
          </p>
          <Link href="/exams" className="ptit-btn-primary mt-4 inline-block px-5 py-2 text-sm">
            Khám phá kho đề thi
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <ExamCard
              key={exam.id}
              exam={exam}
              isAuthenticated
              onFavoriteToggled={(examId, isFav) => {
                if (!isFav) {
                  setExams((prev) => prev.filter((item) => item.id !== examId));
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
