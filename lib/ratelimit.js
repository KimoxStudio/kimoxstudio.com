import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

let hourlyLimiter = null;
let dailyLimiter = null;

function buildLimiters() {
  if (hourlyLimiter && dailyLimiter) return { hourlyLimiter, dailyLimiter };
  // Accept env vars from either direct Upstash signup or Vercel
  // Marketplace's Redis integration (which is also Upstash under the
  // hood but names the vars differently when auto-provisioned).
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.REDIS_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.REDIS_TOKEN;
  if (!url || !token) return { hourlyLimiter: null, dailyLimiter: null };
  const redis = new Redis({ url, token, retry: false });
  hourlyLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, '1 h'),
    analytics: true,
    prefix: 'kimox:contact:hour',
  });
  dailyLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, '24 h'),
    analytics: true,
    prefix: 'kimox:contact:day',
  });
  return { hourlyLimiter, dailyLimiter };
}

/**
 * Returns { ok: true } on success or { ok: false, retryAfter: seconds }
 * if the caller has hit either window. When Upstash credentials are not
 * configured, returns { ok: true, skipped: true } so local dev still works.
 * When Upstash is unreachable the message goes through too: losing a lead is
 * worse than losing the limit, and the honeypot and timing gate still apply.
 */
export async function checkContactLimit(ip) {
  const { hourlyLimiter, dailyLimiter } = buildLimiters();
  if (!hourlyLimiter || !dailyLimiter) return { ok: true, skipped: true };
  const key = ip || 'anonymous';
  let hourly, daily;
  try {
    [hourly, daily] = await Promise.all([
      hourlyLimiter.limit(`h:${key}`),
      dailyLimiter.limit(`d:${key}`),
    ]);
  } catch (err) {
    console.error('[contact] rate limiter unavailable', err);
    return { ok: true, skipped: true };
  }
  if (!hourly.success) {
    return { ok: false, retryAfter: Math.ceil((hourly.reset - Date.now()) / 1000), window: 'hourly' };
  }
  if (!daily.success) {
    return { ok: false, retryAfter: Math.ceil((daily.reset - Date.now()) / 1000), window: 'daily' };
  }
  return { ok: true };
}
