const hits = new Map<string, number[]>();

/**
 * Durable when UPSTASH_REDIS_REST_URL/TOKEN are set (shared across instances
 * and restarts); otherwise best-effort in-memory fallback.
 */
export async function isRateLimited(
  key: string,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      const bucket = `ratelimit:${key}:${Math.floor(Date.now() / windowMs)}`;
      const res = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify([
          ["INCR", bucket],
          ["PEXPIRE", bucket, String(windowMs)],
        ]),
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        return (data[0]?.result ?? 0) > limit;
      }
    } catch {
      // Fall through to in-memory rather than blocking applicants.
    }
  }
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits)
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return recent.length > limit;
}
