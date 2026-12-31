'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Code2,
  FileCheck2,
  Lightbulb,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  CODING_PROBLEMS,
  MOCK_EXAMS,
  type JudgeLanguage,
} from '@/lib/practice-data';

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

export default function PracticePage() {
  const [mode, setMode] = useState<'quiz' | 'judge'>('judge');

  // --- CODE JUDGE STATE ---
  const [selectedProbId, setSelectedProbId] = useState(CODING_PROBLEMS[0].id);
  const [language, setLanguage] = useState<JudgeLanguage>('cpp');
  const [code, setCode] = useState(CODING_PROBLEMS[0].starterCode.cpp);
  const [showHint, setShowHint] = useState(false);
  const [judging, setJudging] = useState(false);
  const [judgeError, setJudgeError] = useState('');
  const [judgeOutput, setJudgeOutput] = useState<{
    verdict: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE';
    passed: number;
    total: number;
    results: TestResult[];
  } | null>(null);

  const problem = CODING_PROBLEMS.find((p) => p.id === selectedProbId) ?? CODING_PROBLEMS[0];

  useEffect(() => {
    setCode(problem.starterCode[language]);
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
    } catch {
      setJudgeError('Không thể kết nối máy chấm.');
    } finally {
      setJudging(false);
    }
  };

  // --- MOCK QUIZ STATE (REAL EXAM ROOM) ---
  const [selectedExamId, setSelectedExamId] = useState(MOCK_EXAMS[0].id);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(MOCK_EXAMS[0].durationMinutes * 60);

  const mockExam = MOCK_EXAMS.find((m) => m.id === selectedExamId) ?? MOCK_EXAMS[0];
  const answeredCount = mockExam.questions.filter((q) => answers[q.id] !== undefined).length;
  const remainingCount = mockExam.questions.length - answeredCount;
  const allAnswered = remainingCount === 0;

  useEffect(() => {
    setQuizStarted(false);
    setAnswers({});
    setSubmittedQuiz(false);
    setSecondsLeft(mockExam.durationMinutes * 60);
  }, [mockExam]);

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

  const correctCount = mockExam.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const score10 = ((correctCount / mockExam.questions.length) * 10).toFixed(2);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
            Thi thử PTIT &amp; Luyện Code Online Judge
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Chấm code IT trực tiếp trả kết quả <strong>AC / WA / CE / RE / TLE</strong> &amp; thi
            thử trắc nghiệm có <strong>bảng đáp án chi tiết ở cuối</strong>.
          </p>
        </div>

        <div className="inline-flex rounded-xl border p-1" style={{ borderColor: 'var(--color-border-strong)', backgroundColor: 'var(--color-surface)' }}>
          <button
            type="button"
            onClick={() => setMode('judge')}
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold transition-colors"
            style={{
              backgroundColor: mode === 'judge' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'judge' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Code2 className="h-4 w-4" />
            Luyện Code (AC/WA)
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold transition-colors"
            style={{
              backgroundColor: mode === 'quiz' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'quiz' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <FileCheck2 className="h-4 w-4" />
            Thi thử trắc nghiệm
          </button>
        </div>
      </div>

      {/* MODE: ONLINE JUDGE AC/WA */}
      {mode === 'judge' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Problem List + Statement */}
          <div className="space-y-4 lg:col-span-5">
            <div className="ptit-card rounded-2xl p-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                Chọn bài tập Code PTIT
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {CODING_PROBLEMS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProbId(p.id)}
                    className="flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition-colors"
                    style={{
                      backgroundColor:
                        p.id === problem.id ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                      borderColor:
                        p.id === problem.id ? 'var(--color-primary)' : 'var(--color-border)',
                    }}
                  >
                    <span className="min-w-0">
                      <span className="mr-2 font-bold" style={{ color: 'var(--color-primary)' }}>
                        {p.code}
                      </span>
                      <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                        {p.title}
                      </span>
                    </span>
                    <span className="ml-2 shrink-0 text-[11px] font-bold" style={{ color: 'var(--color-text-muted)' }}>
                      {p.difficulty}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ptit-card rounded-2xl p-5">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="rounded px-2 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                >
                  {problem.code}
                </span>
                <span className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  {problem.subjectCode} • {problem.difficulty}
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
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as JudgeLanguage)}
                  className="ptit-input py-1.5 text-xs font-bold"
                >
                  <option value="cpp">C++ (GCC 13.2)</option>
                  <option value="python">Python 3</option>
                  <option value="java">Java 21</option>
                  <option value="javascript">JavaScript (Node 20)</option>
                </select>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCode(problem.starterCode[language])}
                    className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-1.5 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Code mẫu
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
                rows={16}
                className="w-full resize-y border-0 bg-[#111318] p-4 text-sm leading-relaxed text-[#f3f4f6] focus:outline-none"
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

      {/* MODE: MOCK QUIZ — REAL EXAM ROOM */}
      {mode === 'quiz' && (
        <div className="space-y-6">
          <div className="ptit-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <select
              value={selectedExamId}
              disabled={quizStarted && !submittedQuiz}
              onChange={(e) => setSelectedExamId(e.target.value)}
              className="ptit-input flex-1 text-sm font-bold disabled:opacity-60 sm:max-w-lg"
            >
              {MOCK_EXAMS.map((m) => (
                <option key={m.id} value={m.id}>
                  [{m.subjectCode}] {m.title}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap items-center gap-2.5">
              {quizStarted && (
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
              )}
              {quizStarted && !submittedQuiz && (
                <span
                  className="rounded-full border px-3 py-1.5 text-xs font-bold"
                  style={{
                    borderColor: allAnswered ? 'var(--color-success-border)' : 'var(--color-border-strong)',
                    backgroundColor: allAnswered ? 'var(--color-success-bg)' : 'var(--color-surface-muted)',
                    color: allAnswered ? 'var(--color-success-text)' : 'var(--color-text-secondary)',
                  }}
                >
                  Đã làm {answeredCount}/{mockExam.questions.length}
                </span>
              )}
              {(submittedQuiz || quizStarted) && (
                <button
                  type="button"
                  onClick={() => {
                    if (
                      quizStarted &&
                      !submittedQuiz &&
                      !confirm('Bạn đang trong giờ làm bài. Bạn chắc chắn muốn hủy và làm lại?')
                    ) {
                      return;
                    }
                    setQuizStarted(false);
                    setAnswers({});
                    setSubmittedQuiz(false);
                    setSecondsLeft(mockExam.durationMinutes * 60);
                  }}
                  className="ptit-btn-secondary px-3.5 py-1.5 text-xs"
                >
                  {submittedQuiz ? 'Làm đề mới' : 'Thoát phòng thi'}
                </button>
              )}
            </div>
          </div>

          {!quizStarted ? (
            <div className="ptit-card mx-auto max-w-2xl rounded-2xl p-8 text-center">
              <div
                className="mx-auto mb-3 inline-flex rounded-full px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                  border: '1px solid var(--color-primary-border)',
                }}
              >
                PHÒNG THI THỬ PTIT — {mockExam.subjectCode}
              </div>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
                {mockExam.title}
              </h2>
              <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}>
                  <div className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                    {mockExam.questions.length}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Số câu</div>
                </div>
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}>
                  <div className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                    {mockExam.durationMinutes}p
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Thời gian</div>
                </div>
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}>
                  <div className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                    10.0
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Thang điểm</div>
                </div>
              </div>
              <ul
                className="mx-auto mt-5 max-w-md space-y-1.5 text-left text-xs leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <li>• Đồng hồ đếm ngược ngay khi bấm <strong>Bắt đầu làm bài</strong>.</li>
                <li>• <strong>Bắt buộc trả lời đủ {mockExam.questions.length}/{mockExam.questions.length} câu</strong> mới được bấm nộp bài.</li>
                <li>• Khi hết giờ (<strong>00:00</strong>), hệ thống tự động thu bài và chấm điểm.</li>
                <li>• Đáp án đúng &amp; giải thích chi tiết chỉ hiển thị ở cuối sau khi nộp bài.</li>
              </ul>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmittedQuiz(false);
                  setSecondsLeft(mockExam.durationMinutes * 60);
                  setQuizStarted(true);
                }}
                className="ptit-btn-primary mt-6 inline-flex items-center gap-2 px-8 py-3 text-base"
              >
                <Play className="h-5 w-5" />
                Bắt đầu làm bài
              </button>
            </div>
          ) : (
            <>
              {/* Quick question navigator */}
              <div className="ptit-card flex flex-wrap items-center gap-2 rounded-2xl p-4">
                <span className="mr-1 text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                  Phiếu trả lời:
                </span>
                {mockExam.questions.map((q, idx) => {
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
                              borderColor: isDone ? 'var(--color-primary)' : 'var(--color-border-strong)',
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

              <div className="space-y-4">
                {mockExam.questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  return (
                    <div
                      id={`quiz-q-${q.id}`}
                      key={q.id}
                      className="ptit-card scroll-mt-24 rounded-2xl p-5"
                    >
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
                      Bạn đã trả lời đủ {mockExam.questions.length}/{mockExam.questions.length} câu — sẵn sàng nộp bài!
                    </p>
                  )}
                </div>
              ) : (
                <section className="ptit-card rounded-2xl p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
                      Kết quả &amp; Đáp án chi tiết
                    </h2>
                    <div className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                      Điểm: <span style={{ color: 'var(--color-primary)' }}>{score10}/10</span> ({correctCount}/{mockExam.questions.length} câu đúng)
                    </div>
                  </div>

                  <div className="space-y-3">
                    {mockExam.questions.map((q, idx) => {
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
                              Câu {idx + 1}: Đáp án đúng là{' '}
                              <strong style={{ color: 'var(--color-primary)' }}>
                                {String.fromCharCode(65 + q.correctIndex)}
                              </strong>
                              {' '}({q.options[q.correctIndex]})
                            </span>
                          </div>
                          <p className="mt-1.5 pl-6 text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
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
    </div>
  );
}
