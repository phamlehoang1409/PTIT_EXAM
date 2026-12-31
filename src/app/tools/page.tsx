'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Calculator,
  CalendarClock,
  CheckCircle2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Timer,
  Trash2,
} from 'lucide-react';
import { useGamification } from '@/components/GamificationProvider';
import { PTIT_CHEATSHEETS, type CheatSheetItem } from '@/lib/cheatsheets';

interface GpaCourse {
  id: string;
  name: string;
  credits: number;
  score10: number;
}

interface ExamReminder {
  id: string;
  subject: string;
  date: string;
  room?: string;
}

const GPA_STORAGE_KEY = 'ptit-gpa-courses-v1';
const EXAM_DATES_STORAGE_KEY = 'ptit-exam-countdown-v1';

const PTIT_GRADE_SCALE = [
  { letter: 'A+', min: 9.0, gpa4: 4.0 },
  { letter: 'A', min: 8.5, gpa4: 3.7 },
  { letter: 'B+', min: 8.0, gpa4: 3.5 },
  { letter: 'B', min: 7.0, gpa4: 3.0 },
  { letter: 'C+', min: 6.5, gpa4: 2.5 },
  { letter: 'C', min: 5.5, gpa4: 2.0 },
  { letter: 'D+', min: 5.0, gpa4: 1.5 },
  { letter: 'D', min: 4.0, gpa4: 1.0 },
  { letter: 'F', min: 0, gpa4: 0.0 },
];

function convertScore10ToPtit(score10: number) {
  for (const row of PTIT_GRADE_SCALE) {
    if (score10 >= row.min) return row;
  }
  return PTIT_GRADE_SCALE[PTIT_GRADE_SCALE.length - 1];
}

function getAcademicRank(gpa4: number): string {
  if (gpa4 >= 3.6) return 'Xuất sắc';
  if (gpa4 >= 3.2) return 'Giỏi';
  if (gpa4 >= 2.5) return 'Khá';
  if (gpa4 >= 2.0) return 'Trung bình';
  return 'Cần cố gắng';
}

export default function ToolsPage() {
  const { awardXp } = useGamification();
  const [tab, setTab] = useState<'gpa' | 'focus' | 'cheatsheet'>('gpa');
  const [cheatSearch, setCheatSearch] = useState('');
  const [cheatCat, setCheatCat] = useState<'ALL' | CheatSheetItem['category']>('ALL');

  // --- TAB 1: FINAL EXAM PREDICTOR + GPA ---
  const [ccScore, setCcScore] = useState(10);
  const [ktScore, setKtScore] = useState(8);
  const [thScore, setThScore] = useState(8);
  const [ccWeight, setCcWeight] = useState(10);
  const [ktWeight, setKtWeight] = useState(20);
  const [thWeight, setThWeight] = useState(20);

  const finalWeight = Math.max(10, 100 - ccWeight - ktWeight - thWeight);
  const currentComponentSum =
    (ccScore * ccWeight + ktScore * ktWeight + thScore * thWeight) / 100;

  const [courses, setCourses] = useState<GpaCourse[]>([
    { id: 'c1', name: 'Cấu trúc dữ liệu & Giải thuật', credits: 3, score10: 8.5 },
    { id: 'c2', name: 'Cơ sở dữ liệu', credits: 3, score10: 7.8 },
  ]);
  const [newCourseName, setNewCourseName] = useState('');
  const [newCredits, setNewCredits] = useState(3);
  const [newScore10, setNewScore10] = useState(8.0);

  // --- TAB 2: EXAM COUNTDOWN + POMODORO ---
  const [reminders, setReminders] = useState<ExamReminder[]>([]);
  const [examSubj, setExamSubj] = useState('');
  const [examDate, setExamDate] = useState('');
  const [examRoom, setExamRoom] = useState('');

  const [focusMinutes, setFocusMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const completedRef = useRef(false);

  // Load saved GPA courses and exam dates
  useEffect(() => {
    try {
      const savedGpa = window.localStorage.getItem(GPA_STORAGE_KEY);
      if (savedGpa) setCourses(JSON.parse(savedGpa));
      const savedDates = window.localStorage.getItem(EXAM_DATES_STORAGE_KEY);
      if (savedDates) setReminders(JSON.parse(savedDates));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(GPA_STORAGE_KEY, JSON.stringify(courses));
    } catch {
      // ignore
    }
  }, [courses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(EXAM_DATES_STORAGE_KEY, JSON.stringify(reminders));
    } catch {
      // ignore
    }
  }, [reminders]);

  // Pomodoro tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (!isBreak && !completedRef.current) {
            completedRef.current = true;
            awardXp(25, `Hoàn thành phiên tập trung ${focusMinutes} phút`);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, isBreak, focusMinutes, awardXp]);

  const gpaStats = useMemo(() => {
    const totalCredits = courses.reduce((s, c) => s + c.credits, 0);
    if (totalCredits === 0) return { totalCredits: 0, gpa4: 0, gpa10: 0 };
    const sum4 = courses.reduce((s, c) => s + convertScore10ToPtit(c.score10).gpa4 * c.credits, 0);
    const sum10 = courses.reduce((s, c) => s + c.score10 * c.credits, 0);
    return {
      totalCredits,
      gpa4: sum4 / totalCredits,
      gpa10: sum10 / totalCredits,
    };
  }, [courses]);

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;
    setCourses((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        name: newCourseName.trim(),
        credits: Math.max(1, Math.min(10, Number(newCredits) || 3)),
        score10: Math.max(0, Math.min(10, Number(newScore10) || 0)),
      },
    ]);
    setNewCourseName('');
  };

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examSubj.trim() || !examDate) return;
    setReminders((prev) =>
      [
        ...prev,
        {
          id: `${Date.now()}`,
          subject: examSubj.trim(),
          date: examDate,
          room: examRoom.trim() || undefined,
        },
      ].sort((a, b) => a.date.localeCompare(b.date))
    );
    setExamSubj('');
    setExamRoom('');
  };

  const selectFocusPreset = (mins: number, breakMode = false) => {
    setTimerRunning(false);
    completedRef.current = false;
    setIsBreak(breakMode);
    setFocusMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const daysUntil = (dateStr: string) => {
    const target = new Date(`${dateStr}T00:00:00`);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
            Tiện ích Sinh viên PTIT
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Tính điểm GPA thang 4.0, dự báo điểm thi cuối kỳ, đếm ngược lịch thi &amp; đồng hồ Pomodoro (+25 XP/phiên).
          </p>
        </div>

        <div
          className="grid w-full grid-cols-3 rounded-xl border p-1 sm:inline-flex sm:w-auto"
          style={{
            borderColor: 'var(--color-border-strong)',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <button
            type="button"
            onClick={() => setTab('gpa')}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors sm:gap-1.5 sm:px-4 sm:text-sm"
            style={{
              backgroundColor: tab === 'gpa' ? 'var(--color-primary)' : 'transparent',
              color: tab === 'gpa' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Calculator className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">GPA &amp; Điểm</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('focus')}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors sm:gap-1.5 sm:px-4 sm:text-sm"
            style={{
              backgroundColor: tab === 'focus' ? 'var(--color-primary)' : 'transparent',
              color: tab === 'focus' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Timer className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Lịch &amp; Focus</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('cheatsheet')}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors sm:gap-1.5 sm:px-4 sm:text-sm"
            style={{
              backgroundColor: tab === 'cheatsheet' ? 'var(--color-primary)' : 'transparent',
              color: tab === 'cheatsheet' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Công thức</span>
          </button>
        </div>
      </div>

      {/* TAB 1: GPA + FINAL EXAM PREDICTOR */}
      {tab === 'gpa' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Predictor */}
          <div className="ptit-card space-y-4 rounded-2xl p-5 lg:col-span-5">
            <div>
              <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Dự báo điểm thi Cuối kỳ
              </h2>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Nhập điểm thành phần để biết cần tối thiểu bao nhiêu điểm cuối kỳ (trọng số còn lại:{' '}
                <strong>{finalWeight}%</strong>).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="mb-1 block font-bold">Chuyên cần ({ccWeight}%)</label>
                <div className="flex gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.1}
                    value={ccScore}
                    onChange={(e) => setCcScore(Number(e.target.value))}
                    className="ptit-input w-full py-1.5 text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    max={40}
                    step={5}
                    value={ccWeight}
                    onChange={(e) => setCcWeight(Number(e.target.value))}
                    title="Trọng số %"
                    className="ptit-input w-16 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold">Kiểm tra ({ktWeight}%)</label>
                <div className="flex gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.1}
                    value={ktScore}
                    onChange={(e) => setKtScore(Number(e.target.value))}
                    className="ptit-input w-full py-1.5 text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    max={40}
                    step={5}
                    value={ktWeight}
                    onChange={(e) => setKtWeight(Number(e.target.value))}
                    title="Trọng số %"
                    className="ptit-input w-16 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div className="col-span-2">
                <label className="mb-1 block font-bold">Thực hành / BTL ({thWeight}%)</label>
                <div className="flex gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.1}
                    value={thScore}
                    onChange={(e) => setThScore(Number(e.target.value))}
                    className="ptit-input w-full py-1.5 text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    max={40}
                    step={5}
                    value={thWeight}
                    onChange={(e) => setThWeight(Number(e.target.value))}
                    title="Trọng số %"
                    className="ptit-input w-20 py-1.5 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--color-border)' }}>
              {PTIT_GRADE_SCALE.filter((g) => g.min > 0).map((g) => {
                const needed = ((g.min - currentComponentSum) * 100) / finalWeight;
                const impossible = needed > 10;
                const alreadySafe = needed <= 0;
                return (
                  <div
                    key={g.letter}
                    className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs"
                    style={{ backgroundColor: 'var(--color-surface-muted)' }}
                  >
                    <span className="font-bold">
                      Mục tiêu {g.letter} ({g.min}+)
                    </span>
                    <span
                      className="font-bold"
                      style={{
                        color: alreadySafe
                          ? '#16a34a'
                          : impossible
                          ? 'var(--color-text-muted)'
                          : 'var(--color-primary)',
                      }}
                    >
                      {alreadySafe
                        ? 'Đã chắc chắn đạt'
                        : impossible
                        ? 'Không khả thi (>10)'
                        : `Cần thi ≥ ${needed.toFixed(2)} đ`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* GPA Calculator */}
          <div className="ptit-card space-y-4 rounded-2xl p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                  Tính GPA học kỳ / tích lũy PTIT
                </h2>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  Quy đổi chuẩn thang điểm 4.0 &amp; tự động lưu trên máy của bạn.
                </p>
              </div>
              <div className="flex gap-2">
                <div
                  className="rounded-xl px-3 py-1.5 text-center"
                  style={{ backgroundColor: 'var(--color-primary-soft)' }}
                >
                  <div className="text-[10px] font-bold" style={{ color: 'var(--color-primary)' }}>
                    GPA HỆ 4.0
                  </div>
                  <div className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                    {gpaStats.gpa4.toFixed(2)}
                  </div>
                </div>
                <div
                  className="rounded-xl px-3 py-1.5 text-center"
                  style={{ backgroundColor: 'var(--color-surface-muted)' }}
                >
                  <div className="text-[10px] font-bold" style={{ color: 'var(--color-text-muted)' }}>
                    XẾP LOẠI ({gpaStats.totalCredits} TC)
                  </div>
                  <div className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                    {getAcademicRank(gpaStats.gpa4)}
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleAddCourse} className="grid grid-cols-2 gap-2 sm:grid-cols-12">
              <input
                type="text"
                required
                value={newCourseName}
                onChange={(e) => setNewCourseName(e.target.value)}
                placeholder="Tên môn học (VD: Mạng máy tính)"
                className="ptit-input col-span-2 text-sm sm:col-span-6"
              />
              <input
                type="number"
                min={1}
                max={10}
                value={newCredits}
                onChange={(e) => setNewCredits(Number(e.target.value))}
                placeholder="TC"
                title="Số tín chỉ"
                className="ptit-input text-sm sm:col-span-2"
              />
              <input
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={newScore10}
                onChange={(e) => setNewScore10(Number(e.target.value))}
                placeholder="Điểm 10"
                title="Điểm hệ 10"
                className="ptit-input text-sm sm:col-span-2"
              />
              <button type="submit" className="ptit-btn-primary col-span-2 inline-flex items-center justify-center gap-1 py-2 text-xs sm:col-span-2">
                <Plus className="h-4 w-4" />
                Thêm
              </button>
            </form>

            <div className="divide-y rounded-xl border" style={{ borderColor: 'var(--color-border)' }}>
              {courses.length === 0 ? (
                <div className="p-6 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  Chưa có môn học nào. Thêm môn ở trên để tính GPA.
                </div>
              ) : (
                courses.map((c) => {
                  const grade = convertScore10ToPtit(c.score10);
                  return (
                    <div key={c.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                      <div className="min-w-0">
                        <div className="truncate font-bold" style={{ color: 'var(--color-text)' }}>
                          {c.name}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                          {c.credits} tín chỉ • Hệ 10: {c.score10.toFixed(1)}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span
                          className="rounded px-2 py-0.5 text-xs font-bold"
                          style={{
                            backgroundColor:
                              grade.letter === 'F' ? 'var(--color-danger-bg)' : 'var(--color-primary-soft)',
                            color: grade.letter === 'F' ? 'var(--color-danger-text)' : 'var(--color-primary)',
                          }}
                        >
                          {grade.letter} ({grade.gpa4.toFixed(1)})
                        </span>
                        <button
                          type="button"
                          onClick={() => setCourses((prev) => prev.filter((x) => x.id !== c.id))}
                          aria-label="Xóa môn"
                          className="rounded p-1 text-red-500 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXAM COUNTDOWN + POMODORO */}
      {tab === 'focus' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Pomodoro */}
          <div className="ptit-card flex flex-col items-center justify-between rounded-2xl p-6 text-center lg:col-span-5">
            <div>
              <span
                className="inline-flex rounded-full px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: isBreak ? 'var(--color-success-bg)' : 'var(--color-primary-soft)',
                  color: isBreak ? 'var(--color-success-text)' : 'var(--color-primary)',
                }}
              >
                {isBreak ? 'THỜI GIAN NGHỈ NGƠI' : 'PHÒNG TẬP TRUNG POMODORO (+25 XP)'}
              </span>
              <div
                className="mt-5 text-6xl font-bold tracking-tight"
                style={{ color: 'var(--color-text)' }}
              >
                {formatTimer(secondsLeft)}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {[
                { label: '15p Nhanh', mins: 15, brk: false },
                { label: '25p Chuẩn', mins: 25, brk: false },
                { label: '45p Sâu', mins: 45, brk: false },
                { label: '5p Nghỉ', mins: 5, brk: true },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => selectFocusPreset(p.mins, p.brk)}
                  className="rounded-full border px-3 py-1 text-xs font-bold"
                  style={{
                    borderColor:
                      focusMinutes === p.mins && isBreak === p.brk
                        ? 'var(--color-primary)'
                        : 'var(--color-border-strong)',
                    backgroundColor:
                      focusMinutes === p.mins && isBreak === p.brk
                        ? 'var(--color-primary-soft)'
                        : 'var(--color-surface)',
                    color:
                      focusMinutes === p.mins && isBreak === p.brk
                        ? 'var(--color-primary)'
                        : 'var(--color-text-secondary)',
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) {
                    selectFocusPreset(focusMinutes, isBreak);
                  }
                  setTimerRunning((r) => !r);
                }}
                className="ptit-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm"
              >
                {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {timerRunning ? 'Tạm dừng' : 'Bắt đầu'}
              </button>
              <button
                type="button"
                onClick={() => selectFocusPreset(focusMinutes, isBreak)}
                className="ptit-btn-secondary inline-flex items-center gap-1.5 px-4 py-2.5 text-sm"
              >
                <RotateCcw className="h-4 w-4" />
                Đặt lại
              </button>
            </div>
          </div>

          {/* Exam Countdown */}
          <div className="ptit-card space-y-4 rounded-2xl p-5 lg:col-span-7">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
              <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Đếm ngược ngày thi sắp tới
              </h2>
            </div>

            <form onSubmit={handleAddReminder} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <input
                type="text"
                required
                value={examSubj}
                onChange={(e) => setExamSubj(e.target.value)}
                placeholder="Tên môn thi (VD: Giải tích 1)"
                className="ptit-input text-sm sm:col-span-5"
              />
              <input
                type="date"
                required
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="ptit-input text-sm sm:col-span-3"
              />
              <input
                type="text"
                value={examRoom}
                onChange={(e) => setExamRoom(e.target.value)}
                placeholder="Phòng / Ca"
                className="ptit-input text-sm sm:col-span-2"
              />
              <button type="submit" className="ptit-btn-primary inline-flex items-center justify-center gap-1 py-2 text-xs sm:col-span-2">
                <Plus className="h-4 w-4" />
                Lưu
              </button>
            </form>

            <div className="space-y-2">
              {reminders.length === 0 ? (
                <div
                  className="rounded-xl border p-6 text-center text-xs"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                >
                  Chưa có lịch thi nào. Nhập môn thi và ngày thi ở trên để hệ thống đếm ngược tự động.
                </div>
              ) : (
                reminders.map((r) => {
                  const diff = daysUntil(r.date);
                  return (
                    <div
                      key={r.id}
                      className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold" style={{ color: 'var(--color-text)' }}>
                          {r.subject}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                          Ngày {r.date}
                          {r.room ? ` • ${r.room}` : ''}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            diff <= 3 && diff >= 0 ? 'badge-rejected' : 'badge-approved'
                          }`}
                        >
                          {diff > 0
                            ? `Còn ${diff} ngày`
                            : diff === 0
                            ? 'Hôm nay thi!'
                            : `Đã qua ${Math.abs(diff)} ngày`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setReminders((prev) => prev.filter((x) => x.id !== r.id))}
                          aria-label="Xóa lịch thi"
                          className="rounded p-1 text-red-500 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {reminders.some((r) => daysUntil(r.date) >= 0) && (
              <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--color-success-text)' }}>
                <CheckCircle2 className="h-4 w-4" />
                Lịch thi được tự động lưu trên trình duyệt để bạn theo dõi mỗi ngày.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CHEAT SHEET PTIT */}
      {tab === 'cheatsheet' && (
        <div className="space-y-5">
          <div className="ptit-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                type="text"
                value={cheatSearch}
                onChange={(e) => setCheatSearch(e.target.value)}
                placeholder="Tìm môn hoặc công thức (VD: Bayes, Dijkstra, SQL, Subnet)..."
                className="ptit-input w-full pl-9 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'Toán & ĐC', 'CNTT & Code', 'Mạng & Hệ thống'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCheatCat(cat)}
                  className="rounded-full border px-3 py-1 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: cheatCat === cat ? 'var(--color-primary)' : 'var(--color-surface)',
                    borderColor: cheatCat === cat ? 'var(--color-primary)' : 'var(--color-border-strong)',
                    color: cheatCat === cat ? '#FFFFFF' : 'var(--color-text-secondary)',
                  }}
                >
                  {cat === 'ALL' ? 'Tất cả' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PTIT_CHEATSHEETS.filter((item) => {
              if (cheatCat !== 'ALL' && item.category !== cheatCat) return false;
              if (cheatSearch.trim()) {
                const q = cheatSearch.trim().toLowerCase();
                const hay = `${item.code} ${item.subject} ${item.sections
                  .map((s) => `${s.heading} ${s.points.join(' ')}`)
                  .join(' ')}`.toLowerCase();
                return hay.includes(q);
              }
              return true;
            }).map((item) => (
              <div key={item.id} className="ptit-card rounded-2xl p-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span
                    className="rounded px-2 py-0.5 text-xs font-bold"
                    style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                  >
                    {item.code}
                  </span>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                    {item.category}
                  </span>
                </div>
                <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                  {item.subject}
                </h2>
                <div className="mt-3 space-y-3">
                  {item.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-xl border p-3"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: 'var(--color-bg)',
                      }}
                    >
                      <div className="mb-1.5 text-xs font-bold" style={{ color: 'var(--color-primary)' }}>
                        {sec.heading}
                      </div>
                      <ul className="space-y-1 text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                        {sec.points.map((pt) => (
                          <li key={pt}>• {pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
