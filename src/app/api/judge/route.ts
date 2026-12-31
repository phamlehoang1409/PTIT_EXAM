import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { CODING_PROBLEMS, type JudgeLanguage } from '@/lib/practice-data';

const judgeSchema = z.object({
  problemId: z.string().min(1),
  language: z.enum(['cpp', 'python', 'java', 'javascript']),
  code: z.string().min(5, 'Mã nguồn quá ngắn.').max(20000, 'Mã nguồn tối đa 20.000 ký tự.'),
});

const PISTON_LANG_MAP: Record<JudgeLanguage, { language: string; version: string }> = {
  cpp: { language: 'c++', version: '10.2.0' },
  python: { language: 'python', version: '3.10.0' },
  java: { language: 'java', version: '15.0.2' },
  javascript: { language: 'javascript', version: '18.15.0' },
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
    const problem = CODING_PROBLEMS.find((p) => p.id === problemId);
    if (!problem) {
      return NextResponse.json({ error: 'Không tìm thấy bài tập.' }, { status: 404 });
    }

    const langCfg = PISTON_LANG_MAP[language];
    const results: TestCaseResult[] = [];
    let overallVerdict: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE' = 'AC';

    for (let i = 0; i < problem.testCases.length; i++) {
      const tc = problem.testCases[i];

      const upstream = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: langCfg.language,
          version: langCfg.version,
          files: [{ name: language === 'java' ? 'Main.java' : undefined, content: code }],
          stdin: tc.input,
          run_timeout: 3000,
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
        compile?: { code?: number; stderr?: string; stdout?: string };
        run?: { code?: number; signal?: string | null; stdout?: string; stderr?: string };
      };

      // Compile error
      if (payload.compile && payload.compile.code !== 0) {
        overallVerdict = 'CE';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'CE',
          stderr: (payload.compile.stderr || payload.compile.stdout || 'Lỗi biên dịch').slice(0, 800),
        });
        break;
      }

      const run = payload.run ?? {};
      if (run.signal === 'SIGKILL') {
        overallVerdict = 'TLE';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'TLE',
          input: tc.isHidden ? undefined : tc.input,
        });
        continue;
      }

      if (run.code !== 0) {
        overallVerdict = 'RE';
        results.push({
          index: i + 1,
          isHidden: Boolean(tc.isHidden),
          status: 'RE',
          input: tc.isHidden ? undefined : tc.input,
          stderr: (run.stderr || 'Runtime error').slice(0, 500),
        });
        continue;
      }

      const actual = normalizeOutput(run.stdout || '');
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
