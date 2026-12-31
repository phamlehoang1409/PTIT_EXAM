'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Flame, Sparkles, Trophy } from 'lucide-react';

const STORAGE_KEY = 'ptit-exam-hub-gamification-v1';

export interface GamificationState {
  xp: number;
  streak: number;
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
  awardXp: (amount: number, reason: string, stat?: 'download' | 'quiz' | 'ac') => void;
}

const DEFAULT_STATE: GamificationState = {
  xp: 0,
  streak: 0,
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
          streak: stillAlive ? Number(parsed.streak || 0) : 0,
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
        const prevLevel = getLevelFromXp(prev.xp);
        const newXp = prev.xp + amount;
        const newLevel = getLevelFromXp(newXp);

        let newStreak = prev.streak;
        let streakLit = false;
        if (prev.lastStudyDate !== today) {
          newStreak = prev.lastStudyDate === yesterday ? prev.streak + 1 : 1;
          streakLit = true;
        }

        const next: GamificationState = {
          xp: newXp,
          streak: newStreak,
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

        if (newLevel > prevLevel) {
          pushToast(
            `Lên cấp! Level ${newLevel} — ${getRankTitle(newLevel)}`,
            `+${amount} XP (${reason})`,
            true
          );
        } else {
          pushToast(
            `+${amount} XP • ${reason}`,
            streakLit ? `Ngọn lửa đã sáng: Chuỗi ${newStreak} ngày!` : `Tổng XP: ${newXp}`,
            false
          );
        }

        return next;
      });
    },
    [pushToast]
  );

  const today = hydrated ? getDateKey() : '';
  const isActiveToday = Boolean(today && state.lastStudyDate === today);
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
        awardXp,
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
