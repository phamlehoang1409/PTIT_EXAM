'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coins,
  Crown,
  Flame,
  Gift,
  Shield,
  ShoppingBag,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import {
  DAILY_QUESTS,
  getLevelFromXp,
  getRankTitle,
  SHOP_ITEMS,
  useGamification,
  type ShopItem,
} from '@/components/GamificationProvider';

interface LeaderboardEntry {
  id: string;
  name: string;
  major: string;
  xp: number;
  streak: number;
  badges: string[];
  isMe?: boolean;
}

const ITEM_ICON: Record<ShopItem['id'], React.ReactNode> = {
  streak_freeze: <Shield className="h-6 w-6 text-sky-500" />,
  double_xp: <Zap className="h-6 w-6 text-amber-500" />,
  badge_pro: <Award className="h-6 w-6 text-[#C8102E]" />,
  badge_vip: <Crown className="h-6 w-6 text-amber-500" />,
};

export default function ShopPage() {
  const { user } = useAuth();
  const {
    xp,
    coins,
    level,
    streak,
    streakFreezes,
    isDoubleXpActive,
    doubleXpUntil,
    unlockedBadges,
    rankTitle,
    dailyDownloads,
    dailyQuizzes,
    dailyAc,
    dailyClaimed,
    buyItem,
    claimDailyQuest,
  } = useGamification();

  const [tab, setTab] = useState<'shop' | 'leaderboard'>('shop');
  const [serverBoard, setServerBoard] = useState<LeaderboardEntry[]>([]);
  const [isLiveBoard, setIsLiveBoard] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/gamification', { cache: 'no-store' });
        if (!res.ok) return;
        const json = await res.json();
        if (json.synced && Array.isArray(json.leaderboard) && json.leaderboard.length > 0) {
          setServerBoard(json.leaderboard);
          setIsLiveBoard(true);
        }
      } catch {
        // fallback gracefully
      }
    })();
  }, [xp]);

  const leaderboard = useMemo(() => {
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
    } else if (!user && list.length === 0 && xp > 0) {
      list.push({
        id: 'me',
        name: 'Bạn (Chưa đăng nhập)',
        major: 'PTIT',
        xp,
        streak,
        badges: unlockedBadges,
        isMe: true,
      });
    }
    return list.sort((a, b) => b.xp - a.xp);
  }, [serverBoard, user, xp, streak, unlockedBadges]);

  const myRank = leaderboard.findIndex((e) => e.isMe) + 1;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
            Cửa hàng Xu, Nhiệm vụ &amp; Đua top
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Hoàn thành nhiệm vụ mỗi ngày để nhận thêm Xu PTIT, mua tiện ích và leo bảng xếp hạng.
          </p>
        </div>

        <div
          className="grid w-full grid-cols-2 rounded-xl border p-1 sm:inline-flex sm:w-auto"
          style={{
            borderColor: 'var(--color-border-strong)',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <button
            type="button"
            onClick={() => setTab('shop')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold transition-colors sm:px-4 sm:text-sm"
            style={{
              backgroundColor: tab === 'shop' ? 'var(--color-primary)' : 'transparent',
              color: tab === 'shop' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Cửa hàng &amp; NV</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('leaderboard')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold transition-colors sm:px-4 sm:text-sm"
            style={{
              backgroundColor: tab === 'leaderboard' ? 'var(--color-primary)' : 'transparent',
              color: tab === 'leaderboard' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Trophy className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Đua top</span>
          </button>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="ptit-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
            <Coins className="h-4 w-4 text-amber-500" />
            Xu hiện có
          </div>
          <div className="mt-1 text-2xl font-bold text-amber-500">{coins.toLocaleString('vi-VN')}</div>
        </div>
        <div className="ptit-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
            <Sparkles className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
            Cấp độ
          </div>
          <div className="mt-1 text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            Lv.{level}
          </div>
          <div className="truncate text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{rankTitle}</div>
        </div>
        <div className="ptit-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
            <Flame className="h-4 w-4 text-orange-500" />
            Chuỗi lửa
          </div>
          <div className="mt-1 text-2xl font-bold text-orange-500">{streak} ngày</div>
          <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
            Giữ chuỗi: {streakFreezes} bùa
          </div>
        </div>
        <div className="ptit-card rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
            <Zap className="h-4 w-4 text-amber-500" />
            Hiệu ứng x2 XP
          </div>
          <div className="mt-1 text-base font-bold" style={{ color: isDoubleXpActive ? '#16a34a' : 'var(--color-text-muted)' }}>
            {isDoubleXpActive ? 'Đang kích hoạt' : 'Chưa bật'}
          </div>
          {isDoubleXpActive && doubleXpUntil && (
            <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              Đến {new Date(doubleXpUntil).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
            </div>
          )}
        </div>
      </div>

      {/* SHOP + DAILY QUESTS TAB */}
      {tab === 'shop' && (
        <div className="space-y-6">
          {/* Daily Quests */}
          <section className="ptit-card rounded-2xl p-5">
            <div className="mb-3 flex items-center gap-2">
              <Gift className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
              <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Nhiệm vụ hàng ngày
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {DAILY_QUESTS.map((q) => {
                const progress =
                  q.id === 'quest_download'
                    ? dailyDownloads
                    : q.id === 'quest_quiz'
                    ? dailyQuizzes
                    : dailyAc;
                const done = progress >= q.target;
                const claimed = dailyClaimed.includes(q.id);
                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border p-3.5"
                    style={{
                      borderColor: claimed
                        ? 'var(--color-success-border)'
                        : done
                        ? 'var(--color-primary)'
                        : 'var(--color-border)',
                      backgroundColor: 'var(--color-bg)',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                          {q.title}
                        </span>
                        <span className="text-[11px] font-bold" style={{ color: 'var(--color-text-muted)' }}>
                          {Math.min(progress, q.target)}/{q.target}
                        </span>
                      </div>
                      <p className="mt-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        {q.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-xs font-bold text-amber-500">
                        +{q.rewardXp} XP • +{q.rewardCoins} xu
                      </span>
                      <button
                        type="button"
                        disabled={!done || claimed}
                        onClick={() => claimDailyQuest(q.id)}
                        className="ptit-btn-primary inline-flex items-center gap-1 px-3 py-1 text-xs disabled:opacity-50"
                      >
                        {claimed ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Đã nhận
                          </>
                        ) : done ? (
                          'Nhận thưởng'
                        ) : (
                          'Chưa xong'
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Shop Items */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SHOP_ITEMS.map((item) => {
              const ownedBadge = item.category === 'badge' && unlockedBadges.includes(item.id);
              const canAfford = coins >= item.price;
              return (
                <div key={item.id} className="ptit-card flex flex-col justify-between gap-4 rounded-2xl p-5">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--color-surface-muted)' }}
                    >
                      {ITEM_ICON[item.id]}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
                          {item.name}
                        </h2>
                        {item.id === 'streak_freeze' && streakFreezes > 0 && (
                          <span className="badge-approved rounded px-1.5 py-0.5 text-[10px] font-bold">
                            Đang có {streakFreezes}
                          </span>
                        )}
                        {ownedBadge && (
                          <span className="badge-approved rounded px-1.5 py-0.5 text-[10px] font-bold">
                            Đã sở hữu
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between border-t pt-3"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-500">
                      <Coins className="h-4 w-4" />
                      {item.price} xu
                    </span>
                    <button
                      type="button"
                      disabled={ownedBadge || !canAfford}
                      onClick={() => buyItem(item.id)}
                      className="ptit-btn-primary px-4 py-1.5 text-xs disabled:opacity-50"
                    >
                      {ownedBadge ? 'Đã sở hữu' : canAfford ? 'Mua ngay' : 'Chưa đủ xu'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* LEADERBOARD TAB */}
      {tab === 'leaderboard' && (
        <div className="ptit-card overflow-hidden rounded-2xl">
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
            style={{
              backgroundColor: 'var(--color-surface-muted)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              <Trophy className="h-4 w-4 text-amber-500" />
              Bảng đua top học tập PTIT
              {isLiveBoard && (
                <span className="badge-approved rounded px-1.5 py-0.5 text-[10px] font-bold">
                  Live Supabase
                </span>
              )}
            </div>
            <span className="text-xs font-bold" style={{ color: 'var(--color-primary)' }}>
              Hạng của bạn: #{myRank}
            </span>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {leaderboard.length === 0 ? (
              <div className="px-5 py-10 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Chưa có dữ liệu xếp hạng. Hãy đăng nhập và học tập (tải tài liệu, thi thử, giải code AC) để ghi danh lên bảng xếp hạng thật!
              </div>
            ) : (
            leaderboard.map((entry, idx) => {
              const entryLevel = getLevelFromXp(entry.xp);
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
                  className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5"
                  style={{
                    backgroundColor: entry.isMe ? 'var(--color-primary-soft)' : undefined,
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`w-7 shrink-0 text-center text-sm font-bold ${medalColor}`}
                      style={!medalColor ? { color: 'var(--color-text-muted)' } : undefined}
                    >
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--color-text)' }}>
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
                        {entry.major} • Lv.{entryLevel} ({getRankTitle(entryLevel)})
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-right">
                    <span className="hidden items-center gap-1 text-xs font-bold text-orange-500 sm:inline-flex">
                      <Flame className="h-3.5 w-3.5" />
                      {entry.streak}
                    </span>
                    <span className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
                      {entry.xp.toLocaleString('vi-VN')} XP
                    </span>
                  </div>
                </div>
              );
            })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
