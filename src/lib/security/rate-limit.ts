import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  backend: "upstash" | "memory";
}

interface MemoryBucket {
  timestamps: number[];
}

const globalStore = globalThis as typeof globalThis & {
  __promptcraftRateBuckets?: Map<string, MemoryBucket>;
};

function getMemoryStore(): Map<string, MemoryBucket> {
  if (!globalStore.__promptcraftRateBuckets) {
    globalStore.__promptcraftRateBuckets = new Map<string, MemoryBucket>();
  }
  return globalStore.__promptcraftRateBuckets;
}

let cachedUpstashLimiter: Map<string, Ratelimit> | null = null;

function getUpstashLimiter(limit: number, windowSeconds: number): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  if (!cachedUpstashLimiter) {
    cachedUpstashLimiter = new Map();
  }
  const cacheKey = `${limit}:${windowSeconds}`;
  const existing = cachedUpstashLimiter.get(cacheKey);
  if (existing) return existing;

  const redis = new Redis({ url, token });
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(limit, `${windowSeconds} s`),
    prefix: "promptcraft_rl",
  });
  cachedUpstashLimiter.set(cacheKey, limiter);
  return limiter;
}

/**
 * Extracts a client identifier from standard proxy headers without logging raw PII.
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  return realIp || "127.0.0.1";
}

/**
 * Checks sliding-window rate limits using Upstash Redis when configured,
 * falling back cleanly to an in-memory sliding-window store in local/single-node setups.
 */
export async function checkRateLimit(
  identifier: string,
  options: { limit?: number; windowSeconds?: number } = {}
): Promise<RateLimitResult> {
  const limit = options.limit ?? 25;
  const windowSeconds = options.windowSeconds ?? 60;

  const upstash = getUpstashLimiter(limit, windowSeconds);
  if (upstash) {
    try {
      const res = await upstash.limit(identifier);
      return {
        allowed: res.success,
        limit: res.limit,
        remaining: res.remaining,
        resetAt: res.reset,
        backend: "upstash",
      };
    } catch {
      // Fall through to in-memory limiter if Upstash encounters transient network failure.
    }
  }

  const store = getMemoryStore();
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const bucket = store.get(identifier) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < windowMs);

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0] ?? now;
    store.set(identifier, bucket);
    return {
      allowed: false,
      limit,
      remaining: 0,
      resetAt: oldest + windowMs,
      backend: "memory",
    };
  }

  bucket.timestamps.push(now);
  store.set(identifier, bucket);

  // Prevent unbounded growth in long-running Node processes
  if (store.size > 5000) {
    const firstKey = store.keys().next().value;
    if (firstKey) store.delete(firstKey);
  }

  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - bucket.timestamps.length),
    resetAt: now + windowMs,
    backend: "memory",
  };
}
