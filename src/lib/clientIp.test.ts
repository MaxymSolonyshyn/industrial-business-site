import { describe, it, expect, afterEach, vi } from "vitest";
import { clientIp } from "./clientIp";

const request = (headers: Record<string, string>) =>
    new Request("http://localhost/api/contact", { headers });

describe("clientIp", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("uses x-real-ip on Vercel", () => {
        vi.stubEnv("VERCEL", "1");
        expect(clientIp(request({ "x-real-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.1" }))).toBe("203.0.113.7");
    });

    it("falls back to the first x-forwarded-for value on Vercel", () => {
        vi.stubEnv("VERCEL", "1");
        expect(clientIp(request({ "x-forwarded-for": "198.51.100.1, 10.0.0.1" }))).toBe("198.51.100.1");
    });

    it("uses a shared key on Vercel when no header is present", () => {
        vi.stubEnv("VERCEL", "1");
        expect(clientIp(request({}))).toBe("local");
    });

    it("ignores client headers outside Vercel", () => {
        vi.stubEnv("VERCEL", "");
        expect(clientIp(request({ "x-real-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.1" }))).toBe("local");
    });
});
