import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ALL_CODING_PROBLEMS, type JudgeLanguage } from '@/lib/practice-data';
import { checkRateLimit, verifySameOrigin } from '@/lib/rate-limit';

const judgeSchema = z.object({
  problemId: z.string().min(1).max(40),
  language: z.enum(['cpp', 'python', 'java', 'javascript']),
  code: z.string().min(5, 'Mã nguồn quá ngắn.').max(15000, 'Mã nguồn tối đa 15.000 ký tự.'),
});

const WANDBOX_COMPILER_MAP: Record<JudgeLanguage, string> = {
  cpp: 'gcc-13.2.0',
  python: 'cpython-head',
  java: 'openjdk-jdk-21+35',
  javascript: 'nodejs-20.17.0',
};

function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export interface TestCaseResult {
  index: number;
  isHidden: boolean;
  status: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE';
  input?: string;
  expected?: string;
  actual?: string;
  stderr?: string;
}

export async function POST(req: NextRequest) {
  const originErr = verifySameOrigin(req);
  if (originErr) return originErr;
  const rateErr = checkRateLimit(req, 'code-judge', 12, 60_000);
  if (rateErr) return rateErr;

  try {
    const body = await req.json();
    const parsed = judgeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Yêu cầu chấm bài không hợp lệ.' },
        { status: 400 }
      );
    }

    const { problemId, language, code } = parsed.data;
    const problem = ALL_CODING_PROBLEMS.find((p) => p.id === problemId);
    if (!problem) {
      return NextResponse.json({ error: 'Không tìm thấy bài tập.' }, { status: 404 });
    }

    const compiler = WANDBOX_COMPILER_MAP[language];
    // Wandbox saves Java code as prog.java, so remove `public` from `public class Main`
    const preparedCode =
      language === 'java' ? code.replace(/\bpublic\s+class\s+Main\b/g, 'class Main') : code;

    const results: TestCaseResult[] = [];
    let overallVerdict: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE' = 'AC';

    for (let i = 0; i < problem.testCases.length; i++) {
      const tc = problem.testCases[i];

      const upstream = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compiler,
          code: preparedCode,
          stdin: tc.input,
        }),
        cache: 'no-store',
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            error: `Máy chấm trực tuyến tạm thời quá tải (HTTP ${upstream.status}). Vui lòng thử lại sau vài giây.`,
          },
          { status: 502 }
        );
      }

      const payload = (await upstream.json()) as {
        status?: string;
        signal?: string;
        compiler_error?: string;
        compiler_message?: string;
        program_output?: string;
        program_error?: string;
        program_message?: string;
      };

      // Compile Error
      if (payload.compiler_error && payload.compiler_error.trim().length > 0) {
        overallVerdict = 'CE';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'CE',
          stderr: payload.compiler_error.slice(0, 800),
        });
        break;
      }

      // Time Limit / Killed
      if (payload.signal && /kill|xcpu/i.test(payload.signal)) {
        overallVerdict = 'TLE';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'TLE',
          input: tc.isHidden ? undefined : tc.input,
        });
        continue;
      }

      // Runtime Error
      if (payload.status !== undefined && payload.status !== '0') {
        overallVerdict = 'RE';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'RE',
          input: tc.isHidden ? undefined : tc.input,
          stderr: (payload.program_error || payload.program_message || `Exit code ${payload.status}`).slice(0, 500),
        });
        continue;
      }

      const actual = normalizeOutput(payload.program_output ?? payload.program_message ?? '');
      const expected = normalizeOutput(tc.expected);
      if (actual === expected) {
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'AC',
          input: tc.isHidden ? undefined : tc.input,
          expected: tc.isHidden ? undefined : expected,
          actual: tc.isHidden ? undefined : actual,
        });
      } else {
        if (overallVerdict === 'AC') overallVerdict = 'WA';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'WA',
          input: tc.isHidden ? undefined : tc.input,
          expected: tc.isHidden ? undefined : expected,
          actual: tc.isHidden ? undefined : actual,
        });
      }
    }

    const passed = results.filter((r) => r.status === 'AC').length;
    return NextResponse.json({
      verdict: overallVerdict,
      passed,
      total: problem.testCases.length,
      results,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Lỗi máy chấm bài.' },
      { status: 500 }
    );
  }
}
