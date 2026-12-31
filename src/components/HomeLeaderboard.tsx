'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, Crown, Flame, Trophy } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { getLevelFromXp, getRankTitle, useGamification } from './GamificationProvider';

interface LeaderboardEntry {
  id: string;
  name: string;
  major: string;
  xp: number;
  streak: number;
  badges: string[];
  isMe?: boolean;
}

export function HomeLeaderboard() {
  const { user } = useAuth();
  const { xp, streak, unlockedBadges } = useGamification();
  const [serverBoard, setServerBoard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch('/api/gamification', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const json = await res.json();
        if (Array.isArray(json.leaderboard)) {
          setServerBoard(json.leaderboard);
        }
      } catch {
        // ignore network errors
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [xp]);

  const entries = useMemo(() => {
    const list = [...serverBoard];
    if (user && !list.some((e) => e.isMe) && xp > 0) {
      list.push({
        id: user.id,
        name: user.full_name,
        major: user.student_id || 'PTIT',
        xp,
        streak,
        badges: unlockedBadges,
        isMe: true,
      });
    }
    return list.sort((a, b) => b.xp - a.xp).slice(0, 5);
  }, [serverBoard, user, xp, streak, unlockedBadges]);

  return (
    <section className="mx-auto w-full max-w-2xl px-4 pb-8 pt-6 sm:px-6">
      <div className="ptit-card overflow-hidden rounded-2xl">
        <div
          className="flex items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
          style={{
            backgroundColor: 'var(--color-surface-muted)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            <Trophy className="h-4 w-4 text-amber-500" />
            Bảng đua top học tập PTIT
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
            style={{ color: 'var(--color-primary)' }}
          >
            Xem tất cả &amp; Cửa hàng <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-2 p-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-10 animate-pulse rounded-lg"
                style={{ backgroundColor: 'var(--color-surface-muted)' }}
              />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="px-4 py-6 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Chưa có dữ liệu xếp hạng. Hãy đăng nhập và tải tài liệu / thi thử / giải code AC để lên top đầu tiên!
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {entries.map((entry, idx) => {
              const lvl = getLevelFromXp(entry.xp);
              const medalColor =
                idx === 0
                  ? 'text-amber-500'
                  : idx === 1
                  ? 'text-slate-400'
                  : idx === 2
                  ? 'text-orange-600'
                  : '';
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5"
                  style={{
                    backgroundColor: entry.isMe ? 'var(--color-primary-soft)' : undefined,
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`w-6 shrink-0 text-center text-xs font-bold ${medalColor}`}
                      style={!medalColor ? { color: 'var(--color-text-muted)' } : undefined}
                    >
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="flex items-center gap-1.5 text-sm font-bold"
                        style={{ color: 'var(--color-text)' }}
                      >
                        <span className="truncate">{entry.name}</span>
                        {entry.badges.includes('badge_vip') && (
                          <Crown className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                        )}
                        {entry.badges.includes('badge_pro') && (
                          <Award className="h-3.5 w-3.5 shrink-0 text-[#C8102E]" />
                        )}
                        {entry.isMe && (
                          <span
                            className="rounded px-1.5 py-0.5 text-[10px] font-bold"
                            style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                          >
                            Bạn
                          </span>
                        )}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                        {entry.major} • Lv.{lvl} ({getRankTitle(lvl)})
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 text-right">
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-orange-500">
                      <Flame className="h-3.5 w-3.5" />
                      {entry.streak}
                    </span>
                    <span className="text-xs font-bold sm:text-sm" style={{ color: 'var(--color-primary)' }}>
                      {entry.xp.toLocaleString('vi-VN')} XP
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
