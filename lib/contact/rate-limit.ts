type RateLimitWindow = {
  count: number;
  resetAt: number;
};

export type ContactRateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_KEYS = 10_000;

const windows = new Map<string, RateLimitWindow>();

export function getContactRateLimitKey(headers: Headers): string {
  const realIp = headers.get("x-real-ip")?.trim();
  const forwardedIp = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = realIp || forwardedIp || "unknown";

  return `contact:${ip.slice(0, 128)}`;
}

export function checkContactRateLimit(
  key: string,
  now = Date.now(),
): ContactRateLimitResult {
  const current = windows.get(key);

  if (current && current.resetAt > now) {
    if (current.count >= MAX_REQUESTS_PER_WINDOW) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((current.resetAt - now) / 1000),
        ),
      };
    }

    current.count += 1;
    return { allowed: true };
  }

  windows.set(key, { count: 1, resetAt: now + WINDOW_MS });

  if (windows.size > MAX_TRACKED_KEYS) {
    for (const [trackedKey, window] of windows) {
      if (window.resetAt <= now) {
        windows.delete(trackedKey);
      }
    }

    while (windows.size > MAX_TRACKED_KEYS) {
      const oldestKey = windows.keys().next().value;
      if (oldestKey === undefined) break;
      windows.delete(oldestKey);
    }
  }

  return { allowed: true };
}
