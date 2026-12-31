'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  FileCheck2,
  Flame,
  Layers,
  Lightbulb,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  ALL_CODING_PROBLEMS,
  BANK_SUBJECTS,
  generateRandomQuiz,
  getEmptyTemplate,
  QUESTION_BANK,
  type BankQuestion,
  type CodingProblem,
  type JudgeLanguage,
} from '@/lib/practice-data';
import { useGamification } from '@/components/GamificationProvider';
import { CustomSelect } from '@/components/CustomSelect';
import { appendPracticeHistory } from '@/lib/practice-history';

interface TestResult {
  index: number;
  isHidden: boolean;
  status: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE';
  input?: string;
  expected?: string;
  actual?: string;
  stderr?: string;
}

const VERDICT_META = {
  AC: { label: 'AC — Accepted (Chính xác!)', cls: 'badge-approved' },
  WA: { label: 'WA — Wrong Answer (Sai kết quả)', cls: 'badge-rejected' },
  CE: { label: 'CE — Compile Error (Lỗi biên dịch)', cls: 'badge-pending' },
  RE: { label: 'RE — Runtime Error (Lỗi chạy)', cls: 'badge-rejected' },
  TLE: { label: 'TLE — Time Limit Exceeded (Quá thời gian)', cls: 'badge-pending' },
} as const;

const DIFFICULTY_OPTIONS: Array<'ALL' | CodingProblem['difficulty']> = [
  'ALL',
  'Dễ',
  'Trung bình',
  'Khó',
  'Cao cấp',
];

const DIFFICULTY_XP: Record<CodingProblem['difficulty'], number> = {
  Dễ: 50,
  'Trung bình': 75,
  Khó: 100,
  'Cao cấp': 150,
};

const WRONG_QUESTIONS_KEY = 'ptit-wrong-questions-v1';

export default function PracticePage() {
  const { awardXp } = useGamification();
  const [mode, setMode] = useState<'quiz' | 'judge' | 'flashcard'>('judge');

  // --- FLASHCARD & WRONG ANSWERS STATE ---
  const [wrongIds, setWrongIds] = useState<number[]>([]);
  const [flashSubject, setFlashSubject] = useState<string>('ALL');
  const [onlyWrongMode, setOnlyWrongMode] = useState(false);
  const [flashIndex, setFlashIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WRONG_QUESTIONS_KEY);
      if (raw) setWrongIds(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const updateWrongIds = (updater: (prev: number[]) => number[]) => {
    setWrongIds((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(WRONG_QUESTIONS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // --- CODE JUDGE STATE (RANDOM PROBLEM + EMPTY SKELETON) ---
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | CodingProblem['difficulty']>('ALL');
  const [selectedProbId, setSelectedProbId] = useState(ALL_CODING_PROBLEMS[0].id);
  const [language, setLanguage] = useState<JudgeLanguage>('cpp');
  const [code, setCode] = useState(getEmptyTemplate('cpp'));
  const [showHint, setShowHint] = useState(false);
  const [judging, setJudging] = useState(false);
  const [judgeError, setJudgeError] = useState('');
  const [judgeOutput, setJudgeOutput] = useState<{
    verdict: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE';
    passed: number;
    total: number;
    results: TestResult[];
  } | null>(null);

  const filteredProblems =
    difficultyFilter === 'ALL'
      ? ALL_CODING_PROBLEMS
      : ALL_CODING_PROBLEMS.filter((p) => p.difficulty === difficultyFilter);

  const problem = ALL_CODING_PROBLEMS.find((p) => p.id === selectedProbId) ?? ALL_CODING_PROBLEMS[0];

  // Pick a random problem on first load so students never get the same fixed problem
  useEffect(() => {
    const idx = Math.floor(Math.random() * ALL_CODING_PROBLEMS.length);
    setSelectedProbId(ALL_CODING_PROBLEMS[idx].id);
  }, []);

  const pickRandomFromPool = (pool: CodingProblem[], excludeId?: string) => {
    if (pool.length === 0) return;
    const others = excludeId ? pool.filter((p) => p.id !== excludeId) : pool;
    const candidates = others.length > 0 ? others : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setSelectedProbId(pick.id);
  };

  const handleRandomProblem = () => {
    pickRandomFromPool(filteredProblems, selectedProbId);
  };

  const handleSelectDifficulty = (diff: 'ALL' | CodingProblem['difficulty']) => {
    setDifficultyFilter(diff);
    const pool =
      diff === 'ALL'
        ? ALL_CODING_PROBLEMS
        : ALL_CODING_PROBLEMS.filter((p) => p.difficulty === diff);
    if (pool.length > 0 && !pool.some((p) => p.id === selectedProbId)) {
      pickRandomFromPool(pool);
    }
  };

  useEffect(() => {
    setCode(getEmptyTemplate(language));
    setJudgeOutput(null);
    setJudgeError('');
    setShowHint(false);
  }, [problem, language]);

  const handleRunJudge = async () => {
    setJudging(true);
    setJudgeError('');
    setJudgeOutput(null);
    try {
      const res = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: problem.id, language, code }),
      });
      const json = await res.json();
      if (!res.ok) {
        setJudgeError(json.error || 'Chưa thể chấm bài.');
        return;
      }
      setJudgeOutput(json);
      appendPracticeHistory({
        id: `${Date.now()}`,
        kind: 'judge',
        problemCode: problem.code,
        problemTitle: problem.title,
        subjectCode: problem.subjectCode,
        language,
        verdict: json.verdict,
        createdAt: new Date().toISOString(),
      });
      if (json.verdict === 'AC') {
        const reward = DIFFICULTY_XP[problem.difficulty] ?? 50;
        awardXp(reward, `Giải AC bài ${problem.code} (${problem.difficulty})`, 'ac');
      }
    } catch {
      setJudgeError('Không thể kết nối máy chấm.');
    } finally {
      setJudging(false);
    }
  };

  // --- MOCK QUIZ STATE (PICK MAJOR + SUBJECT CHECKBOXES + RANDOM EXAM ROOM) ---
  const [selectedFacultyFilter, setSelectedFacultyFilter] = useState<string>('ALL');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['INT1306']);
  const [desiredCount, setDesiredCount] = useState<number>(10);
  const [generatedQuestions, setGeneratedQuestions] = useState<BankQuestion[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const quizAwardedRef = useRef(false);

  const facultyOptions = Array.from(new Set(BANK_SUBJECTS.map((s) => s.facultyCode)));
  const visibleBankSubjects =
    selectedFacultyFilter === 'ALL'
      ? BANK_SUBJECTS
      : BANK_SUBJECTS.filter((s) => s.facultyCode === selectedFacultyFilter);

  const totalPoolCount = BANK_SUBJECTS.filter((s) => selectedSubjects.includes(s.subjectCode)).reduce(
    (sum, s) => sum + s.count,
    0
  );

  const toggleSubjectCode = (code: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleStartRandomExam = () => {
    if (selectedSubjects.length === 0) return;
    const quiz = generateRandomQuiz(selectedSubjects, desiredCount);
    if (quiz.length === 0) return;
    setGeneratedQuestions(quiz);
    setAnswers({});
    setSubmittedQuiz(false);
    quizAwardedRef.current = false;
    setSecondsLeft(Math.max(5, quiz.length * 2) * 60);
    setQuizStarted(true);
  };

  const answeredCount = generatedQuestions.filter((q) => answers[q.id] !== undefined).length;
  const remainingCount = generatedQuestions.length - answeredCount;
  const allAnswered = generatedQuestions.length > 0 && remainingCount === 0;

  useEffect(() => {
    if (mode !== 'quiz' || !quizStarted || submittedQuiz) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmittedQuiz(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [mode, quizStarted, submittedQuiz]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctCount = generatedQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const score10 =
    generatedQuestions.length > 0
      ? ((correctCount / generatedQuestions.length) * 10).toFixed(2)
      : '0.00';

  useEffect(() => {
    if (!submittedQuiz || !quizStarted || generatedQuestions.length === 0) return;
    if (quizAwardedRef.current) return;
    quizAwardedRef.current = true;
    const wrongInAttempt = generatedQuestions
      .filter((q) => answers[q.id] !== q.correctIndex)
      .map((q) => q.id);
    if (wrongInAttempt.length > 0) {
      updateWrongIds((prev) => Array.from(new Set([...prev, ...wrongInAttempt])));
    }
    const xpEarned = 30 + correctCount * 5;
    appendPracticeHistory({
      id: `${Date.now()}`,
      kind: 'quiz',
      subjects: selectedSubjects,
      correct: correctCount,
      total: generatedQuestions.length,
      score10: Number(score10),
      createdAt: new Date().toISOString(),
    });
    awardXp(
      xpEarned,
      `Hoàn thành đề thi thử (${correctCount}/${generatedQuestions.length} câu đúng)`,
      'quiz'
    );
  }, [submittedQuiz, quizStarted, generatedQuestions, answers, correctCount, awardXp]);

  const flashCards = QUESTION_BANK.filter((q) => {
    if (onlyWrongMode && !wrongIds.includes(q.id)) return false;
    if (flashSubject !== 'ALL' && q.subjectCode !== flashSubject) return false;
    return true;
  });
  const activeFlashCard = flashCards[flashIndex] ?? flashCards[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-6 sm:gap-4">
        <div>
          <h1 className="text-xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
            Thi thử PTIT &amp; Luyện Code Online Judge
          </h1>
          <p className="mt-0.5 hidden text-sm sm:mt-1 sm:block" style={{ color: 'var(--color-text-muted)' }}>
            Chấm code IT trực tiếp trả kết quả <strong>AC / WA / CE / RE / TLE</strong> &amp; thi
            thử trắc nghiệm có <strong>bảng đáp án chi tiết ở cuối</strong>.
          </p>
        </div>

        <div className="grid w-full grid-cols-3 rounded-xl border p-1 sm:inline-flex sm:w-auto" style={{ borderColor: 'var(--color-border-strong)', backgroundColor: 'var(--color-surface)' }}>
          <button
            type="button"
            onClick={() => setMode('judge')}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors sm:gap-1.5 sm:px-4 sm:text-sm"
            style={{
              backgroundColor: mode === 'judge' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'judge' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Code2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Code</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors sm:gap-1.5 sm:px-4 sm:text-sm"
            style={{
              backgroundColor: mode === 'quiz' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'quiz' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Thi thử</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcard')}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors sm:gap-1.5 sm:px-4 sm:text-sm"
            style={{
              backgroundColor: mode === 'flashcard' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'flashcard' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Layers className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Flashcard</span>
          </button>
        </div>
      </div>

      {/* MODE: ONLINE JUDGE AC/WA */}
      {mode === 'judge' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Problem List + Statement */}
          <div className="space-y-4 lg:col-span-5">
            <div className="ptit-card space-y-3 rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-primary)' }}>
                    Chế độ bốc đề ngẫu nhiên
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    Ngân hàng <strong>{ALL_CODING_PROBLEMS.length}</strong> bài Code PTIT (<strong>{filteredProblems.length}</strong> bài phù hợp) — chỉ để khung trống.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRandomProblem}
                  className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Đổi đề ngẫu nhiên
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DIFFICULTY_OPTIONS.map((diff) => {
                  const active = difficultyFilter === diff;
                  const count =
                    diff === 'ALL'
                      ? ALL_CODING_PROBLEMS.length
                      : ALL_CODING_PROBLEMS.filter((p) => p.difficulty === diff).length;
                  return (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => handleSelectDifficulty(diff)}
                      className="rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface)',
                        borderColor: active ? 'var(--color-primary)' : 'var(--color-border-strong)',
                        color: active ? '#FFFFFF' : 'var(--color-text-secondary)',
                      }}
                    >
                      {diff === 'ALL' ? `Tất cả (${count})` : `${diff} (${count})`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ptit-card rounded-2xl p-5">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span
                  className="rounded px-2 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                >
                  {problem.code}
                </span>
                <span className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  {problem.subjectCode} • {problem.difficulty}
                </span>
                <span
                  className="ml-auto inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary-border)',
                  }}
                >
                  <Flame className="h-3 w-3" />+{DIFFICULTY_XP[problem.difficulty]} XP khi AC
                </span>
              </div>
              <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                {problem.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {problem.description}
              </p>

              <div className="mt-4 space-y-2 text-sm">
                <div>
                  <strong style={{ color: 'var(--color-text)' }}>Input:</strong>{' '}
                  <span style={{ color: 'var(--color-text-secondary)' }}>{problem.inputFormat}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--color-text)' }}>Output:</strong>{' '}
                  <span style={{ color: 'var(--color-text-secondary)' }}>{problem.outputFormat}</span>
                </div>
              </div>

              {/* Sample cases */}
              <div className="mt-4 space-y-2">
                {problem.testCases
                  .filter((tc) => !tc.isHidden)
                  .map((tc, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-2 gap-2 rounded-lg border p-2.5 text-xs"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: 'var(--color-surface-muted)',
                      }}
                    >
                      <div>
                        <div className="font-bold" style={{ color: 'var(--color-text-muted)' }}>
                          Sample Input #{i + 1}
                        </div>
                        <pre className="mt-1 whitespace-pre-wrap">{tc.input}</pre>
                      </div>
                      <div>
                        <div className="font-bold" style={{ color: 'var(--color-text-muted)' }}>
                          Expected Output
                        </div>
                        <pre className="mt-1 whitespace-pre-wrap font-bold">{tc.expected}</pre>
                      </div>
                    </div>
                  ))}
              </div>

              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold hover:underline"
                style={{ color: 'var(--color-primary)' }}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý thuật toán'}
              </button>
              {showHint && (
                <p
                  className="mt-2 rounded-lg border p-2.5 text-xs"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    borderColor: 'var(--color-primary-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {problem.hint}
                </p>
              )}
            </div>
          </div>

          {/* Code Editor + Results */}
          <div className="space-y-4 lg:col-span-7">
            <div className="ptit-card overflow-hidden rounded-2xl">
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
                style={{
                  backgroundColor: 'var(--color-surface-muted)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <CustomSelect
                  value={language}
                  onChange={(val) => setLanguage(val as JudgeLanguage)}
                  className="w-48"
                  buttonClassName="py-1.5 text-xs font-bold"
                  options={[
                    { value: 'cpp', label: 'C++ (GCC 13.2)' },
                    { value: 'python', label: 'Python 3' },
                    { value: 'java', label: 'Java 21' },
                    { value: 'javascript', label: 'JavaScript (Node 20)' },
                  ]}
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCode(getEmptyTemplate(language))}
                    className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-1.5 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Xóa làm lại
                  </button>
                  <button
                    type="button"
                    disabled={judging}
                    onClick={() => void handleRunJudge()}
                    className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {judging ? 'Đang chấm bài...' : 'Nộp bài & Chấm AC/WA'}
                  </button>
                </div>
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                rows={10}
                className="h-60 w-full resize-y border-0 bg-[#111318] p-3 text-sm leading-relaxed text-[#f3f4f6] focus:outline-none sm:h-[380px] sm:p-4"
                style={{ fontFamily: 'Consolas, Monaco, "Courier New", monospace' }}
              />
            </div>

            {judgeError && (
              <div className="badge-rejected rounded-xl p-4 text-sm font-semibold">
                {judgeError}
              </div>
            )}

            {judgeOutput && (
              <div className="ptit-card rounded-2xl p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-3 py-1.5 text-sm font-bold ${VERDICT_META[judgeOutput.verdict].cls}`}
                  >
                    {VERDICT_META[judgeOutput.verdict].label}
                  </span>
                  <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                    Đạt {judgeOutput.passed} / {judgeOutput.total} test case
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {judgeOutput.results.map((r) => (
                    <div
                      key={r.index}
                      className="rounded-xl border p-3 text-xs"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: 'var(--color-bg)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold">
                          Test #{r.index} {r.isHidden ? '(Test ẩn)' : '(Mẫu)'}
                        </span>
                        <span className={`rounded px-2 py-0.5 font-bold ${VERDICT_META[r.status].cls}`}>
                          {r.status}
                        </span>
                      </div>
                      {!r.isHidden && r.status === 'WA' && (
                        <div className="mt-2 space-y-1 opacity-90">
                          <div>Input: <code>{r.input}</code></div>
                          <div>Kỳ vọng: <code>{r.expected}</code></div>
                          <div>Thực tế: <code>{r.actual || '(rỗng)'}</code></div>
                        </div>
                      )}
                      {r.stderr && (
                        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded bg-black/80 p-2 text-[11px] text-red-300">
                          {r.stderr}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE: MOCK QUIZ — PICK MAJOR + SUBJECT CHECKBOXES + RANDOM EXAM ROOM */}
      {mode === 'quiz' && (
        <div className="space-y-6">
          {!quizStarted ? (
            <div className="ptit-card mx-auto max-w-4xl space-y-6 rounded-2xl p-6 sm:p-8">
              <div className="text-center">
                <div
                  className="mx-auto mb-2 inline-flex rounded-full px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary-border)',
                  }}
                >
                  PHÒNG THI THỬ NGẪU NHIÊN PTIT
                </div>
                <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
                  Chọn ngành &amp; tích môn học để tự động tạo đề
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  Hệ thống tự động xáo trộn câu hỏi và đáp án A/B/C/D chuẩn phòng thi thật.
                </p>
              </div>

              {/* Filter by major/faculty */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: 'var(--color-text-secondary)' }}>
                    Lọc theo ngành:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedFacultyFilter('ALL')}
                    className="rounded-full border px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor:
                        selectedFacultyFilter === 'ALL' ? 'var(--color-primary)' : 'var(--color-surface)',
                      borderColor:
                        selectedFacultyFilter === 'ALL' ? 'var(--color-primary)' : 'var(--color-border-strong)',
                      color: selectedFacultyFilter === 'ALL' ? '#FFFFFF' : 'var(--color-text)',
                    }}
                  >
                    Tất cả ngành
                  </button>
                  {facultyOptions.map((fc) => (
                    <button
                      key={fc}
                      type="button"
                      onClick={() => setSelectedFacultyFilter(fc)}
                      className="rounded-full border px-3 py-1 text-xs font-bold"
                      style={{
                        backgroundColor:
                          selectedFacultyFilter === fc ? 'var(--color-primary)' : 'var(--color-surface)',
                        borderColor:
                          selectedFacultyFilter === fc ? 'var(--color-primary)' : 'var(--color-border-strong)',
                        color: selectedFacultyFilter === fc ? '#FFFFFF' : 'var(--color-text)',
                      }}
                    >
                      {fc}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSubjects(visibleBankSubjects.map((s) => s.subjectCode))
                    }
                    className="font-bold hover:underline"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    Chọn tất cả
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSubjects([])}
                    className="font-semibold hover:underline"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Bỏ chọn
                  </button>
                </div>
              </div>

              {/* Subject checkboxes */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {visibleBankSubjects.map((subj) => {
                  const checked = selectedSubjects.includes(subj.subjectCode);
                  return (
                    <label
                      key={subj.subjectCode}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors"
                      style={{
                        backgroundColor: checked ? 'var(--color-primary-soft)' : 'var(--color-bg)',
                        borderColor: checked ? 'var(--color-primary)' : 'var(--color-border)',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSubjectCode(subj.subjectCode)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#C8102E]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--color-primary)' }}>
                          <span>{subj.subjectCode}</span>
                          <span style={{ color: 'var(--color-text-muted)' }}>• {subj.facultyCode}</span>
                        </div>
                        <div className="text-sm font-bold leading-snug" style={{ color: 'var(--color-text)' }}>
                          {subj.subjectName}
                        </div>
                        <div className="mt-0.5 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                          {subj.count} câu trong ngân hàng
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Count + Start */}
              <div
                className="flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="font-bold" style={{ color: 'var(--color-text)' }}>
                    Số câu random:
                  </span>
                  <CustomSelect
                    value={String(desiredCount)}
                    onChange={(val) => setDesiredCount(Number(val))}
                    className="w-44"
                    buttonClassName="py-1.5 text-sm font-bold"
                    options={[5, 10, 15, 20, 30].map((n) => ({
                      value: String(n),
                      label: `${n} câu (${Math.max(5, n * 2)} phút)`,
                    }))}
                  />
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    (Khả dụng: <strong>{totalPoolCount}</strong> câu từ {selectedSubjects.length} môn đã tích)
                  </span>
                </div>

                <button
                  type="button"
                  disabled={totalPoolCount === 0}
                  onClick={handleStartRandomExam}
                  className="ptit-btn-primary inline-flex items-center gap-2 px-7 py-3 text-sm"
                >
                  <Play className="h-4 w-4" />
                  Tạo đề ngẫu nhiên &amp; Bắt đầu thi
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Exam Room Top Bar */}
              <div className="ptit-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
                <div className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  Đề thi ngẫu nhiên • {generatedQuestions.length} câu ({selectedSubjects.join(', ')})
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold ${
                      !submittedQuiz && secondsLeft <= 120 ? 'animate-pulse badge-rejected' : ''
                    }`}
                    style={
                      submittedQuiz || secondsLeft > 120
                        ? {
                            borderColor: 'var(--color-primary-border)',
                            backgroundColor: 'var(--color-primary-soft)',
                            color: 'var(--color-primary)',
                          }
                        : undefined
                    }
                  >
                    <Clock className="h-4 w-4" />
                    {formatTime(secondsLeft)}
                  </span>

                  {!submittedQuiz && (
                    <span
                      className="rounded-full border px-3 py-1.5 text-xs font-bold"
                      style={{
                        borderColor: allAnswered
                          ? 'var(--color-success-border)'
                          : 'var(--color-border-strong)',
                        backgroundColor: allAnswered
                          ? 'var(--color-success-bg)'
                          : 'var(--color-surface-muted)',
                        color: allAnswered
                          ? 'var(--color-success-text)'
                          : 'var(--color-text-secondary)',
                      }}
                    >
                      Đã làm {answeredCount}/{generatedQuestions.length}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (
                        !submittedQuiz &&
                        !confirm('Bạn đang trong giờ làm bài. Bạn chắc chắn muốn thoát phòng thi?')
                      ) {
                        return;
                      }
                      setQuizStarted(false);
                      setAnswers({});
                      setSubmittedQuiz(false);
                    }}
                    className="ptit-btn-secondary px-3.5 py-1.5 text-xs"
                  >
                    {submittedQuiz ? 'Tạo đề mới' : 'Thoát phòng thi'}
                  </button>
                </div>
              </div>

              {/* Question palette */}
              <div className="ptit-card flex flex-wrap items-center gap-2 rounded-2xl p-4">
                <span className="mr-1 text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                  Phiếu trả lời:
                </span>
                {generatedQuestions.map((q, idx) => {
                  const isDone = answers[q.id] !== undefined;
                  const isRight = submittedQuiz && answers[q.id] === q.correctIndex;
                  const isWrong = submittedQuiz && answers[q.id] !== q.correctIndex;
                  return (
                    <a
                      key={q.id}
                      href={`#quiz-q-${q.id}`}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                        isRight ? 'badge-approved' : isWrong ? 'badge-rejected' : ''
                      }`}
                      style={
                        !submittedQuiz
                          ? {
                              backgroundColor: isDone ? 'var(--color-primary)' : 'var(--color-bg)',
                              borderColor: isDone
                                ? 'var(--color-primary)'
                                : 'var(--color-border-strong)',
                              color: isDone ? '#FFFFFF' : 'var(--color-text)',
                            }
                          : undefined
                      }
                    >
                      {idx + 1}
                    </a>
                  );
                })}
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {generatedQuestions.map((q, idx) => {
                  const chosen = answers[q.id];
                  return (
                    <div
                      id={`quiz-q-${q.id}`}
                      key={q.id}
                      className="ptit-card scroll-mt-24 rounded-2xl p-5"
                    >
                      <div className="mb-1.5 text-[11px] font-bold" style={{ color: 'var(--color-primary)' }}>
                        {q.subjectCode} — {q.subjectName}
                      </div>
                      <h3 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
                        Câu {idx + 1}: {q.question}
                      </h3>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {q.options.map((opt, optIdx) => {
                          const isChosen = chosen === optIdx;
                          const isCorrect = optIdx === q.correctIndex;
                          let styleClass = '';
                          if (submittedQuiz) {
                            if (isCorrect) styleClass = 'badge-approved';
                            else if (isChosen && !isCorrect) styleClass = 'badge-rejected';
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={submittedQuiz}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${styleClass}`}
                              style={
                                !submittedQuiz
                                  ? {
                                      backgroundColor: isChosen
                                        ? 'var(--color-primary-soft)'
                                        : 'var(--color-bg)',
                                      borderColor: isChosen
                                        ? 'var(--color-primary)'
                                        : 'var(--color-border)',
                                      color: 'var(--color-text)',
                                    }
                                  : undefined
                              }
                            >
                              <span className="font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {!submittedQuiz ? (
                <div className="ptit-card flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-center">
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={() => {
                      if (!allAnswered) return;
                      setSubmittedQuiz(true);
                    }}
                    className="ptit-btn-primary inline-flex items-center gap-2 px-8 py-3 text-base"
                  >
                    <FileCheck2 className="h-5 w-5" />
                    Nộp bài &amp; Xem đáp án
                  </button>
                  {!allAnswered ? (
                    <p className="text-xs font-bold" style={{ color: 'var(--color-primary)' }}>
                      Bắt buộc trả lời đủ câu hỏi trước khi nộp — còn {remainingCount} câu chưa chọn đáp án.
                    </p>
                  ) : (
                    <p className="text-xs font-semibold" style={{ color: 'var(--color-success-text)' }}>
                      Bạn đã trả lời đủ {generatedQuestions.length}/{generatedQuestions.length} câu — sẵn sàng nộp bài!
                    </p>
                  )}
                </div>
              ) : (
                <section className="ptit-card rounded-2xl p-6">
                  <div
                    className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
                      Kết quả &amp; Đáp án chi tiết
                    </h2>
                    <div className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                      Điểm: <span style={{ color: 'var(--color-primary)' }}>{score10}/10</span> ({correctCount}/{generatedQuestions.length} câu đúng)
                    </div>
                  </div>

                  <div className="space-y-3">
                    {generatedQuestions.map((q, idx) => {
                      const isRight = answers[q.id] === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className="rounded-xl border p-4 text-sm"
                          style={{
                            borderColor: 'var(--color-border)',
                            backgroundColor: 'var(--color-bg)',
                          }}
                        >
                          <div className="flex items-center gap-2 font-bold">
                            {isRight ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-red-500" />
                            )}
                            <span>
                              Câu {idx + 1} [{q.subjectCode}]: Đáp án đúng là{' '}
                              <strong style={{ color: 'var(--color-primary)' }}>
                                {String.fromCharCode(65 + q.correctIndex)}
                              </strong>{' '}
                              ({q.options[q.correctIndex]})
                            </span>
                          </div>
                          <p
                            className="mt-1.5 pl-6 text-xs leading-relaxed"
                            style={{ color: 'var(--color-text-secondary)' }}
                          >
                            <strong>Giải thích:</strong> {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* MODE: FLASHCARD & WRONG QUESTIONS REVIEW */}
      {mode === 'flashcard' && (
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="ptit-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <CustomSelect
              value={flashSubject}
              onChange={(val) => {
                setFlashSubject(val);
                setFlashIndex(0);
                setFlipped(false);
              }}
              className="w-full sm:w-64"
              buttonClassName="py-1.5 text-xs font-bold"
              options={[
                { value: 'ALL', label: `Tất cả môn (${QUESTION_BANK.length} thẻ)` },
                ...BANK_SUBJECTS.map((s) => ({
                  value: s.subjectCode,
                  label: `${s.subjectCode} — ${s.subjectName} (${s.count})`,
                })),
              ]}
            />

            <button
              type="button"
              onClick={() => {
                setOnlyWrongMode((v) => !v);
                setFlashIndex(0);
                setFlipped(false);
              }}
              className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
              style={{
                backgroundColor: onlyWrongMode ? 'var(--color-primary)' : 'var(--color-surface)',
                borderColor: onlyWrongMode ? 'var(--color-primary)' : 'var(--color-border-strong)',
                color: onlyWrongMode ? '#FFFFFF' : 'var(--color-text)',
              }}
            >
              Ôn câu hay sai ({wrongIds.length})
            </button>
          </div>

          {!activeFlashCard ? (
            <div className="ptit-card rounded-2xl p-10 text-center">
              <p className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                {onlyWrongMode
                  ? 'Bạn chưa có câu nào làm sai! Hãy làm 1 đề thi thử hoặc chuyển sang xem toàn bộ thẻ.'
                  : 'Không có thẻ Flashcard phù hợp.'}
              </p>
              {onlyWrongMode && (
                <button
                  type="button"
                  onClick={() => setOnlyWrongMode(false)}
                  className="ptit-btn-primary mt-3 px-4 py-2 text-xs"
                >
                  Xem tất cả Flashcard
                </button>
              )}
            </div>
          ) : (
            <>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                className="ptit-card cursor-pointer select-none rounded-2xl p-6 transition-all sm:p-8"
                style={{
                  borderColor: flipped ? 'var(--color-primary)' : 'var(--color-border)',
                  minHeight: '260px',
                }}
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-bold" style={{ color: 'var(--color-primary)' }}>
                    {activeFlashCard.subjectCode} — {activeFlashCard.subjectName}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: flipped
                        ? 'var(--color-primary-soft)'
                        : 'var(--color-surface-muted)',
                      color: flipped ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    }}
                  >
                    {flipped ? 'MẶT SAU: ĐÁP ÁN' : 'MẶT TRƯỚC: CHẠM ĐỂ LẬT'}
                  </span>
                </div>

                {!flipped ? (
                  <div className="space-y-3">
                    <h2 className="text-lg font-bold leading-snug" style={{ color: 'var(--color-text)' }}>
                      {activeFlashCard.question}
                    </h2>
                    <div className="grid grid-cols-1 gap-2 pt-2 text-sm sm:grid-cols-2">
                      {activeFlashCard.options.map((opt, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border px-3 py-2"
                          style={{
                            borderColor: 'var(--color-border)',
                            backgroundColor: 'var(--color-bg)',
                          }}
                        >
                          <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="badge-approved inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-bold">
                      <CheckCircle2 className="h-4 w-4" />
                      Đáp án {String.fromCharCode(65 + activeFlashCard.correctIndex)}:{' '}
                      {activeFlashCard.options[activeFlashCard.correctIndex]}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                      <strong>Giải thích:</strong> {activeFlashCard.explanation}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setFlashIndex((i) => (i - 1 + flashCards.length) % flashCards.length);
                    }}
                    className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-2 text-xs"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Trước
                  </button>
                  <span className="text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                    {flashIndex + 1} / {flashCards.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setFlashIndex((i) => (i + 1) % flashCards.length);
                    }}
                    className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-2 text-xs"
                  >
                    Sau
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setFlashIndex(Math.floor(Math.random() * flashCards.length));
                    }}
                    className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-2 text-xs"
                    title="Ngẫu nhiên"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                  </button>
                </div>

                {wrongIds.includes(activeFlashCard.id) ? (
                  <button
                    type="button"
                    onClick={() =>
                      updateWrongIds((prev) => prev.filter((id) => id !== activeFlashCard.id))
                    }
                    className="ptit-btn-primary px-3.5 py-2 text-xs"
                  >
                    Đã thuộc (Xóa khỏi câu sai)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      updateWrongIds((prev) =>
                        prev.includes(activeFlashCard.id) ? prev : [...prev, activeFlashCard.id]
                      )
                    }
                    className="ptit-btn-secondary px-3.5 py-2 text-xs"
                  >
                    Lưu vào câu hay sai
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
