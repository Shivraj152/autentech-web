import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

let redis: Redis | null = null;
let leadLimiter: Ratelimit | null = null;
let feedbackLimiter: Ratelimit | null = null;
let chatLimiter: Ratelimit | null = null;

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

if (url && token) {
  try {
    redis = new Redis({ url, token });
    leadLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, '10 m'),
      prefix: 'lumavane:ratelimit:lead',
    });
    feedbackLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, '10 m'),
      prefix: 'lumavane:ratelimit:feedback',
    });
    chatLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, '10 m'),
      prefix: 'lumavane:ratelimit:chat',
    });
  } catch (err) {
    console.warn('[RATELIMIT] Redis initialisation failed. Failing open.');
  }
}

export { redis };

// In-memory fallback for test environments with LEAD_DRY_RUN=1
const memoryStore = new Map<string, number[]>();

function checkMemoryLimit(ip: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const times = (memoryStore.get(ip) || []).filter((t) => now - t < windowMs);
  if (times.length >= max) {
    return false;
  }
  times.push(now);
  memoryStore.set(ip, times);
  return true;
}

export async function checkRateLimit(
  ip: string,
  type: 'lead' | 'feedback' | 'chat'
): Promise<{ success: boolean; error?: string }> {
  // Check test mode dry run
  if (process.env.LEAD_DRY_RUN === '1') {
    const allowed = checkMemoryLimit(ip, type === 'lead' ? 5 : 10, 10 * 60 * 1000);
    return { success: allowed };
  }

  if (process.env.LEAD_DRY_RUN === 'ratelimit-error') {
    // Simulate limiter error for F24 test -> fail open
    console.info(JSON.stringify({ event: 'lead_ratelimit_error', ip, ts: Date.now() }));
    return { success: true };
  }

  const limiter =
    type === 'lead' ? leadLimiter : type === 'feedback' ? feedbackLimiter : chatLimiter;

  if (!limiter) {
    // If Upstash is not configured, fail open with warning per §17.1
    return { success: true };
  }

  try {
    // Timeout of 1500ms per §17.1 & §23.3
    const limitPromise = limiter.limit(ip);
    const timeoutPromise = new Promise<{ success: boolean }>((_, reject) =>
      setTimeout(() => reject(new Error('Rate limiter timed out')), 1500)
    );

    const res = await Promise.race([limitPromise, timeoutPromise]);
    return { success: res.success };
  } catch (err) {
    console.info(
      JSON.stringify({
        event: `${type}_ratelimit_error`,
        error: (err as Error).message,
        ts: Date.now(),
      })
    );
    // Fail open per §23.3
    return { success: true };
  }
}
