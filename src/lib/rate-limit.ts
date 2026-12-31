import { NextRequest, NextResponse } from 'next/server';

interface Bucket {
  count: number;
  resetAt: number;
}

const globalForRate = globalThis as unknown as {
  __ptitRateBuckets?: Map<string, Bucket>;
};

function getBuckets(): Map<string, Bucket> {
  if (!globalForRate.__ptitRateBuckets) {
    globalForRate.__ptitRateBuckets = new Map<string, Bucket>();
  }
  return globalForRate.__ptitRateBuckets;
}

export function getClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

export function checkRateLimit(
  req: NextRequest,
  namespace: string,
  maxRequests: number,
  windowMs: number
): NextResponse | null {
  const buckets = getBuckets();
  const ip = getClientIp(req);
  const key = `${namespace}:${ip}`;
  const now = Date.now();

  // Opportunistic cleanup to keep memory bounded
  if (buckets.size > 5000) {
    for (const [k, v] of buckets.entries()) {
      if (v.resetAt <= now) buckets.delete(k);
    }
  }

  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (current.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return NextResponse.json(
      {
        error: `Bạn thao tác quá nhanh. Vui lòng chờ ${retryAfterSec} giây rồi thử lại.`,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(retryAfterSec),
          'X-RateLimit-Limit': String(maxRequests),
          'X-RateLimit-Remaining': '0',
        },
      }
    );
  }

  current.count += 1;
  return null;
}

/**
 * Blocks cross-site POST/PATCH/DELETE calls from unauthorized external origins.
 * Allows requests without Origin header (same-origin server/curl/tests) and matches host otherwise.
 */
export function verifySameOrigin(req: NextRequest): NextResponse | null {
  const origin = req.headers.get('origin');
  if (!origin) return null;

  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  if (!host) return null;

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const expectedHost = host.toLowerCase();
    if (originHost === expectedHost) return null;

    // Also allow configured NEXT_PUBLIC_SITE_URL origin
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    if (siteUrl) {
      const siteHost = new URL(siteUrl).host.toLowerCase();
      if (originHost === siteHost) return null;
    }

    return NextResponse.json(
      { error: 'Yêu cầu bị từ chối do nguồn gốc (Origin) không hợp lệ.' },
      { status: 403 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Header Origin không hợp lệ.' },
      { status: 403 }
    );
  }
}
