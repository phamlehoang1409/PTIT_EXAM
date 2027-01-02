'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  Layers,
  Play,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  BANK_SUBJECTS,
  generateRandomQuiz,
  QUESTION_BANK,
  type BankQuestion,
} from '@/lib/practice-data';
import { useGamification } from '@/components/GamificationProvider';
import { CustomSelect } from '@/components/CustomSelect';
import { appendPracticeHistory } from '@/lib/practice-history';

const WRONG_QUESTIONS_KEY = 'ptit-wrong-questions-v1';

export default function PracticePage() {
  const { awardXp } = useGamification();
  const [mode, setMode] = useState<'quiz' | 'flashcard'>('quiz');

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
  }, [submittedQuiz, quizStarted, generatedQuestions, answers, correctCount, selectedSubjects, score10, awardXp]);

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
            Thi thử PTIT &amp; Flashcard ôn tập
          </h1>
          <p className="mt-0.5 hidden text-sm sm:mt-1 sm:block" style={{ color: 'var(--color-text-muted)' }}>
            Chọn môn học để tạo đề thi thử ngẫu nhiên có tính giờ &amp; bảng đáp án chi tiết, hoặc ôn nhanh bằng Flashcard.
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
            onClick={() => setMode('quiz')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold transition-colors sm:px-4 sm:text-sm"
            style={{
              backgroundColor: mode === 'quiz' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'quiz' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Thi thử trắc nghiệm</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcard')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold transition-colors sm:px-4 sm:text-sm"
            style={{
              backgroundColor: mode === 'flashcard' ? 'var(--color-primary)' : 'transparent',
              color: mode === 'flashcard' ? '#FFFFFF' : 'var(--color-text-secondary)',
            }}
          >
            <Layers className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">Flashcard ({wrongIds.length})</span>
          </button>
        </div>
      </div>

      {/* MODE: MOCK QUIZ — PICK MAJOR + SUBJECT CHECKBOXES + RANDOM EXAM ROOM */}
      {mode === 'quiz' && (
        <div className="space-y-6">
          {!quizStarted ? (
            <div className="ptit-card mx-auto max-w-4xl space-y-5 rounded-2xl p-4 sm:space-y-6 sm:p-8">
              <div className="text-center">
                <div
                  className="mx-auto mb-2 inline-flex rounded-full px-3 py-1 text-[11px] font-bold sm:text-xs"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary-border)',
                  }}
                >
                  PHÒNG THI THỬ NGẪU NHIÊN PTIT
                </div>
                <h2 className="text-lg font-bold sm:text-2xl" style={{ color: 'var(--color-text)' }}>
                  Chọn ngành &amp; tích môn học để tạo đề
                </h2>
                <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  Hệ thống tự động xáo trộn câu hỏi và đáp án A/B/C/D chuẩn phòng thi thật.
                </p>
              </div>

              {/* Filter by major/faculty */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedFacultyFilter('ALL')}
                    className="rounded-full border px-2.5 py-1 text-xs font-bold"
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
                      className="rounded-full border px-2.5 py-1 text-xs font-bold"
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

                <div className="flex gap-3 text-xs">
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
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
                {visibleBankSubjects.map((subj) => {
                  const checked = selectedSubjects.includes(subj.subjectCode);
                  return (
                    <label
                      key={subj.subjectCode}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors sm:p-3.5"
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
                className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-5"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-bold" style={{ color: 'var(--color-text)' }}>
                    Số câu:
                  </span>
                  <CustomSelect
                    value={String(desiredCount)}
                    onChange={(val) => setDesiredCount(Number(val))}
                    className="w-40"
                    buttonClassName="py-1.5 text-xs font-bold sm:text-sm"
                    options={[5, 10, 15, 20, 30].map((n) => ({
                      value: String(n),
                      label: `${n} câu (${Math.max(5, n * 2)} phút)`,
                    }))}
                  />
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    (Khả dụng: <strong>{totalPoolCount}</strong> câu)
                  </span>
                </div>

                <button
                  type="button"
                  disabled={totalPoolCount === 0}
                  onClick={handleStartRandomExam}
                  className="ptit-btn-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm sm:w-auto"
                >
                  <Play className="h-4 w-4" />
                  Tạo đề &amp; Bắt đầu thi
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
                      className="ptit-card scroll-mt-24 rounded-2xl p-4 sm:p-5"
                    >
                      <div className="mb-1.5 text-[11px] font-bold" style={{ color: 'var(--color-primary)' }}>
                        {q.subjectCode} — {q.subjectName}
                      </div>
                      <h3 className="text-sm font-bold sm:text-base" style={{ color: 'var(--color-text)' }}>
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
                <section className="ptit-card rounded-2xl p-5 sm:p-6">
                  <div
                    className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <h2 className="text-xl font-bold sm:text-2xl" style={{ color: 'var(--color-primary)' }}>
                      Kết quả &amp; Đáp án chi tiết
                    </h2>
                    <div className="text-base font-bold sm:text-lg" style={{ color: 'var(--color-text)' }}>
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
                className="ptit-card cursor-pointer select-none rounded-2xl p-5 transition-all sm:p-8"
                style={{
                  borderColor: flipped ? 'var(--color-primary)' : 'var(--color-border)',
                  minHeight: '240px',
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
                    {flipped ? 'MẶT SAU: ĐÁP ÁN' : 'CHẠM ĐỂ LẬT'}
                  </span>
                </div>

                {!flipped ? (
                  <div className="space-y-3">
                    <h2 className="text-base font-bold leading-snug sm:text-lg" style={{ color: 'var(--color-text)' }}>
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
                    Đã thuộc (Xóa)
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
