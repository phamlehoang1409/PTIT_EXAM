'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Flame, Sparkles, Trophy } from 'lucide-react';

const STORAGE_KEY = 'ptit-exam-hub-gamification-v1';

export interface ShopItem {
  id: 'streak_freeze' | 'double_xp' | 'badge_pro' | 'badge_vip';
  name: string;
  description: string;
  price: number;
  category: 'utility' | 'badge';
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'streak_freeze',
    name: 'Bùa Giữ Chuỗi (Streak Freeze)',
    description: 'Tự động bảo vệ ngọn lửa học tập nếu bạn lỡ quên học 1 ngày.',
    price: 80,
    category: 'utility',
  },
  {
    id: 'double_xp',
    name: 'Nhân đôi XP (2 giờ)',
    description: 'Tăng x2 toàn bộ XP nhận được khi tải tài liệu, thi thử & giải code AC.',
    price: 120,
    category: 'utility',
  },
  {
    id: 'badge_pro',
    name: 'Huy hiệu Học bá Đỏ',
    description: 'Huy hiệu danh dự nổi bật gắn cạnh tên bạn trên Bảng đua top học tập.',
    price: 200,
    category: 'badge',
  },
  {
    id: 'badge_vip',
    name: 'Vương miện Thủ khoa',
    description: 'Biểu tượng vương miện hiếm dành cho sinh viên PTIT kiên trì nhất.',
    price: 350,
    category: 'badge',
  },
];

export interface GamificationState {
  xp: number;
  coins: number;
  streak: number;
  streakFreezes: number;
  doubleXpUntil: string | null;
  unlockedBadges: string[];
  lastStudyDate: string | null;
  totalDownloads: number;
  totalQuizzes: number;
  totalAc: number;
}

interface ToastItem {
  id: number;
  message: string;
  sub?: string;
  isLevelUp?: boolean;
}

interface GamificationContextValue extends GamificationState {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
  rankTitle: string;
  isActiveToday: boolean;
  isDoubleXpActive: boolean;
  awardXp: (amount: number, reason: string, stat?: 'download' | 'quiz' | 'ac') => void;
  buyItem: (itemId: ShopItem['id']) => { ok: boolean; message: string };
}

const DEFAULT_STATE: GamificationState = {
  xp: 0,
  coins: 50,
  streak: 0,
  streakFreezes: 0,
  doubleXpUntil: null,
  unlockedBadges: [],
  lastStudyDate: null,
  totalDownloads: 0,
  totalQuizzes: 0,
  totalAc: 0,
};

function getDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getDateKey(d);
}

export function getLevelFromXp(xp: number): number {
  return Math.floor(xp / 100) + 1;
}

export function getRankTitle(level: number): string {
  if (level >= 15) return 'Huyền thoại PTIT';
  if (level >= 10) return 'Thủ khoa tương lai';
  if (level >= 6) return 'Học bá BCVT';
  if (level >= 3) return 'Sĩ tử chăm chỉ';
  return 'Tân binh PTIT';
}

const GamificationContext = createContext<GamificationContextValue | undefined>(undefined);

export function GamificationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GamificationState>(DEFAULT_STATE);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<GamificationState>;
        const today = getDateKey();
        const yesterday = getYesterdayKey();
        // Reset streak if missed more than 1 full day
        const stillAlive =
          parsed.lastStudyDate === today || parsed.lastStudyDate === yesterday;
        setState({
          xp: Number(parsed.xp || 0),
          coins: typeof parsed.coins === 'number' ? parsed.coins : 50,
          streak: stillAlive ? Number(parsed.streak || 0) : 0,
          streakFreezes: Number(parsed.streakFreezes || 0),
          doubleXpUntil: parsed.doubleXpUntil || null,
          unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
          lastStudyDate: parsed.lastStudyDate || null,
          totalDownloads: Number(parsed.totalDownloads || 0),
          totalQuizzes: Number(parsed.totalQuizzes || 0),
          totalAc: Number(parsed.totalAc || 0),
        });
      }
    } catch {
      setState(DEFAULT_STATE);
    } finally {
      setHydrated(true);
    }
  }, []);

  const pushToast = useCallback((message: string, sub?: string, isLevelUp = false) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, message, sub, isLevelUp }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const awardXp = useCallback(
    (amount: number, reason: string, stat?: 'download' | 'quiz' | 'ac') => {
      if (amount <= 0) return;
      const today = getDateKey();
      const yesterday = getYesterdayKey();

      setState((prev) => {
        const doubleActive =
          Boolean(prev.doubleXpUntil && new Date(prev.doubleXpUntil).getTime() > Date.now());
        const effectiveXp = doubleActive ? amount * 2 : amount;
        const coinsEarned = Math.max(5, Math.round(effectiveXp / 2));

        const prevLevel = getLevelFromXp(prev.xp);
        const newXp = prev.xp + effectiveXp;
        const newLevel = getLevelFromXp(newXp);

        let newStreak = prev.streak;
        let streakLit = false;
        let usedFreeze = false;
        let newFreezes = prev.streakFreezes;
        if (prev.lastStudyDate !== today) {
          if (prev.lastStudyDate === yesterday) {
            newStreak = prev.streak + 1;
          } else if (prev.streak > 0 && prev.streakFreezes > 0) {
            newStreak = prev.streak + 1;
            newFreezes = prev.streakFreezes - 1;
            usedFreeze = true;
          } else {
            newStreak = 1;
          }
          streakLit = true;
        }

        const next: GamificationState = {
          ...prev,
          xp: newXp,
          coins: prev.coins + coinsEarned,
          streak: newStreak,
          streakFreezes: newFreezes,
          lastStudyDate: today,
          totalDownloads: prev.totalDownloads + (stat === 'download' ? 1 : 0),
          totalQuizzes: prev.totalQuizzes + (stat === 'quiz' ? 1 : 0),
          totalAc: prev.totalAc + (stat === 'ac' ? 1 : 0),
        };

        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }

        const boostTag = doubleActive ? ' (x2 XP!)' : '';
        if (newLevel > prevLevel) {
          pushToast(
            `Lên cấp! Level ${newLevel} — ${getRankTitle(newLevel)}`,
            `+${effectiveXp} XP${boostTag} • +${coinsEarned} xu`,
            true
          );
        } else {
          pushToast(
            `+${effectiveXp} XP${boostTag} • +${coinsEarned} xu`,
            usedFreeze
              ? `Đã dùng 1 Bùa giữ chuỗi! Chuỗi ${newStreak} ngày`
              : streakLit
              ? `Ngọn lửa đã sáng: Chuỗi ${newStreak} ngày!`
              : reason,
            false
          );
        }

        return next;
      });
    },
    [pushToast]
  );

  const buyItem = useCallback(
    (itemId: ShopItem['id']): { ok: boolean; message: string } => {
      const item = SHOP_ITEMS.find((i) => i.id === itemId);
      if (!item) return { ok: false, message: 'Vật phẩm không tồn tại.' };

      if (state.coins < item.price) {
        const msg = `Chưa đủ xu! Cần ${item.price} xu (bạn đang có ${state.coins} xu).`;
        pushToast(msg, 'Hãy tải tài liệu, thi thử hoặc giải code để tích thêm xu.', false);
        return { ok: false, message: msg };
      }

      if (item.category === 'badge' && state.unlockedBadges.includes(item.id)) {
        return { ok: false, message: 'Bạn đã sở hữu huy hiệu này rồi.' };
      }

      const next: GamificationState = {
        ...state,
        coins: state.coins - item.price,
        streakFreezes:
          item.id === 'streak_freeze' ? state.streakFreezes + 1 : state.streakFreezes,
        doubleXpUntil:
          item.id === 'double_xp'
            ? new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
            : state.doubleXpUntil,
        unlockedBadges:
          item.category === 'badge'
            ? [...state.unlockedBadges, item.id]
            : state.unlockedBadges,
      };

      setState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }

      const msg = `Đã mua ${item.name}!`;
      pushToast(msg, `Còn lại ${next.coins} xu PTIT.`, item.category === 'badge');
      return { ok: true, message: msg };
    },
    [state, pushToast]
  );

  const today = hydrated ? getDateKey() : '';
  const isActiveToday = Boolean(today && state.lastStudyDate === today);
  const isDoubleXpActive = Boolean(
    hydrated && state.doubleXpUntil && new Date(state.doubleXpUntil).getTime() > Date.now()
  );
  const level = getLevelFromXp(state.xp);
  const currentLevelXp = state.xp % 100;
  const nextLevelXp = 100;
  const progressPercent = Math.min(100, currentLevelXp);
  const rankTitle = getRankTitle(level);

  return (
    <GamificationContext.Provider
      value={{
        ...state,
        level,
        currentLevelXp,
        nextLevelXp,
        progressPercent,
        rankTitle,
        isActiveToday,
        isDoubleXpActive,
        awardXp,
        buyItem,
      }}
    >
      {children}

      {/* Floating XP / Level-Up / Streak Toasts */}
      {toasts.length > 0 && (
        <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="ptit-card animate-fade-up flex items-center gap-3 rounded-xl px-4 py-3 shadow-elevated"
              style={{
                borderColor: t.isLevelUp ? '#f59e0b' : 'var(--color-primary-border)',
                backgroundColor: 'var(--color-surface-elevated)',
              }}
            >
              {t.isLevelUp ? (
                <Trophy className="h-5 w-5 shrink-0 text-amber-500" />
              ) : t.sub?.includes('Ngọn lửa') ? (
                <Flame className="h-5 w-5 shrink-0 text-orange-500" />
              ) : (
                <Sparkles className="h-5 w-5 shrink-0" style={{ color: 'var(--color-primary)' }} />
              )}
              <div className="leading-tight">
                <div className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  {t.message}
                </div>
                {t.sub && (
                  <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {t.sub}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </GamificationContext.Provider>
  );
}

export function useGamification(): GamificationContextValue {
  const ctx = useContext(GamificationContext);
  if (!ctx) {
    throw new Error('useGamification phải được sử dụng bên trong GamificationProvider.');
  }
  return ctx;
}
