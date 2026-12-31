export const PRACTICE_HISTORY_KEY = 'ptit-practice-history-v1';

export interface QuizHistoryItem {
  id: string;
  kind: 'quiz';
  subjects: string[];
  correct: number;
  total: number;
  score10: number;
  createdAt: string;
}

export interface JudgeHistoryItem {
  id: string;
  kind: 'judge';
  problemCode: string;
  problemTitle: string;
  subjectCode: string;
  language: string;
  verdict: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE';
  createdAt: string;
}

export type PracticeHistoryItem = QuizHistoryItem | JudgeHistoryItem;

export function loadPracticeHistory(): PracticeHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PRACTICE_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendPracticeHistory(item: PracticeHistoryItem): void {
  if (typeof window === 'undefined') return;
  try {
    const current = loadPracticeHistory();
    const next = [item, ...current].slice(0, 50);
    window.localStorage.setItem(PRACTICE_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}
