/**
 * Small request guards for public API routes: origin check, client IP and an
 * in-memory fixed-window rate limiter.
 *
 * NOTE: the rate limiter lives in process memory, so on serverless hosting it is
 * per-instance (best-effort only). Use a shared store (e.g. Redis/KV) if abuse grows.
 */

const ALLOWED_HOSTS = new Set(["carpenterrepair.com", "www.carpenterrepair.com", "localhost", "127.0.0.1"]);

function extraAllowedHosts(): string[] {
  // Optional comma-separated hostnames, e.g. a staging/preview domain.
  return (process.env.ALLOWED_ORIGIN_HOSTS || "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
}

function hostOf(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/** True when the Origin (or, if absent, the Referer) header points at our own site. */
export function isAllowedOrigin(headers: Headers): boolean {
  const host = hostOf(headers.get("origin")) ?? hostOf(headers.get("referer"));
  if (!host) return false;
  return ALLOWED_HOSTS.has(host) || extraAllowedHosts().includes(host);
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  return (headers.get("x-real-ip") || "unknown").trim().slice(0, 64);
}

interface Bucket {
  count: number;
  resetAt: number;
}

export interface RateLimiter {
  /** Records a hit for `key`; returns false when the key is over its limit. */
  hit(key: string, now?: number): boolean;
  size(): number;
}

export function createRateLimiter(limit: number, windowMs: number, maxKeys = 5000): RateLimiter {
  const buckets = new Map<string, Bucket>();
  let lastSweep = 0;

  const sweep = (now: number) => {
    for (const [k, b] of buckets) {
      if (b.resetAt <= now) buckets.delete(k);
    }
    lastSweep = now;
  };

  return {
    hit(key, now = Date.now()) {
      if (now - lastSweep > windowMs || buckets.size >= maxKeys) sweep(now);
      // Hard cap: if still full after sweeping, drop the oldest entry.
      if (buckets.size >= maxKeys) {
        const oldest = buckets.keys().next().value;
        if (oldest !== undefined) buckets.delete(oldest);
      }

      const b = buckets.get(key);
      if (!b || b.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }
      b.count += 1;
      return b.count <= limit;
    },
    size() {
      return buckets.size;
    },
  };
}
