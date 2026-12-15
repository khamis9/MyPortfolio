// Simple in-memory rate limit per key (IP). State lives in each server
// instance, so on serverless hosts it limits bursts per warm instance rather
// than giving a hard global cap. Good enough to stop casual spam.
const hits = new Map(); // key -> array of timestamps (ms)

export function rateLimit(key, { limit, windowMs }) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing forever.
  if (hits.size > 5000) {
    for (const [k, ts] of hits) {
      if (!ts.some((t) => now - t < windowMs)) hits.delete(k);
    }
  }
  return { ok: true, retryAfter: 0 };
}

export function clientIp(request) {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}
