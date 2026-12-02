/**
 * A simple per-visitor limit so nobody can run up the AI bill: at most LIMIT advisor
 * questions per WINDOW_MS from one IP address. Kept in memory, so each server
 * instance counts on its own; that is enough to stop casual abuse.
 */
const LIMIT = 10;
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

export function tooManyRequests(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Forget old visitors so the map can't grow without end.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}
