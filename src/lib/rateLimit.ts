// Lightweight in-memory sliding-window rate limiter, keyed by client IP.
// Purpose here: stop a script from flooding the owner's inbox via the contact
// form. No external store — adequate for a single Node instance (`npm run start`).
// NOTE: on multi-instance / serverless hosting the window is per-instance, so the
// effective limit is (limit × instances). Swap for a shared store (e.g. Redis) if
// this is ever deployed across many instances.

const hits = new Map<string, number[]>();

export type RateLimitResult = { ok: true } | { ok: false; retryAfter: number };

export function rateLimit(
    key: string,
    { limit, windowMs }: { limit: number; windowMs: number }
): RateLimitResult {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((ts) => now - ts < windowMs);

    if (recent.length >= limit) {
        const retryAfter = Math.ceil((windowMs - (now - recent[0])) / 1000);
        hits.set(key, recent);
        return { ok: false, retryAfter };
    }

    recent.push(now);
    hits.set(key, recent);

    // Opportunistic cleanup so idle keys don't accumulate forever.
    if (hits.size > 5000) {
        for (const [k, timestamps] of hits) {
            if (timestamps.every((ts) => now - ts >= windowMs)) {
                hits.delete(k);
            }
        }
    }

    return { ok: true };
}
