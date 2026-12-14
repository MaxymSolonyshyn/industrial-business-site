import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { rateLimit } from "./rateLimit";

const opts = { limit: 3, windowMs: 1000 };

describe("rateLimit", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("allows requests up to the limit", () => {
        const key = "ip-allow";
        expect(rateLimit(key, opts).ok).toBe(true);
        expect(rateLimit(key, opts).ok).toBe(true);
        expect(rateLimit(key, opts).ok).toBe(true);
    });

    it("blocks the request that exceeds the limit and reports retryAfter", () => {
        const key = "ip-block";
        rateLimit(key, opts);
        rateLimit(key, opts);
        rateLimit(key, opts);
        const r = rateLimit(key, opts);
        expect(r.ok).toBe(false);
        if (!r.ok) expect(r.retryAfter).toBeGreaterThan(0);
    });

    it("allows again once the window has elapsed", () => {
        const key = "ip-window";
        rateLimit(key, opts);
        rateLimit(key, opts);
        rateLimit(key, opts);
        expect(rateLimit(key, opts).ok).toBe(false);

        vi.advanceTimersByTime(opts.windowMs + 1);
        expect(rateLimit(key, opts).ok).toBe(true);
    });

    it("keeps counters separate per key", () => {
        const a = "ip-a";
        const b = "ip-b";
        rateLimit(a, opts);
        rateLimit(a, opts);
        rateLimit(a, opts);
        expect(rateLimit(a, opts).ok).toBe(false);
        expect(rateLimit(b, opts).ok).toBe(true);
    });
});
