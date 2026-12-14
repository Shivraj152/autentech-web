import { NextRequest, NextResponse } from 'next/server';
import { feedbackSchema } from '@/lib/validation';
import { checkRateLimit, redis } from '@/lib/ratelimit';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';

  try {
    const rawData = await req.json();
    if (rawData && rawData.page && !rawData.path) {
      rawData.path = rawData.page;
    }
    const result = feedbackSchema.safeParse(rawData);

    if (!result.success) {
      return NextResponse.json({ ok: false, error: 'Invalid feedback data' }, { status: 400 });
    }

    const { path, helpful, comment, website } = result.data;

    // Honeypot check
    if (website && website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Rate limit
    const rateLimit = await checkRateLimit(ip, 'feedback');
    if (!rateLimit.success) {
      return NextResponse.json({ ok: false, error: 'Rate limit exceeded' }, { status: 429 });
    }

    console.info(JSON.stringify({ event: 'feedback_received', path, helpful, ts: Date.now() }));

    // Store in Upstash Redis if configured
    if (redis) {
      try {
        const record = { path, helpful, comment: comment || '', ts: new Date().toISOString() };
        await redis.lpush('autentech:feedback', JSON.stringify(record));
        await redis.ltrim('autentech:feedback', 0, 999);
      } catch {
        // fail silently per §26.2
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 });
  }
}
