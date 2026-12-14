import { describe, it, expect, afterEach, vi } from "vitest";
import { isBannerVisible, openConsentSettings, setConsent } from "./consent";

// Minimal stand-ins for the browser: the test environment is plain Node.
function stubBrowser(initial: Record<string, string>) {
    const jar = new Map(Object.entries(initial));
    const win: Record<string, unknown> = { location: { protocol: "https:", hostname: "www.example.com" } };

    vi.stubGlobal("window", win);
    vi.stubGlobal("document", {
        get cookie() {
            return [...jar].map(([name, value]) => `${name}=${value}`).join("; ");
        },
        set cookie(entry: string) {
            const [pair] = entry.split(";");
            const [name, value] = pair.split("=");
            if (entry.includes("max-age=0")) jar.delete(name);
            else jar.set(name, value);
        },
    });

    return { jar, win };
}

describe("cookie consent", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.unstubAllEnvs();
    });

    it("reopens the banner until a new choice is made", () => {
        stubBrowser({ cookie_consent: "accepted" });
        expect(isBannerVisible()).toBe(false);
        openConsentSettings();
        expect(isBannerVisible()).toBe(true);
        setConsent("accepted");
        expect(isBannerVisible()).toBe(false);
    });

    it("removes GA cookies and disables GA when consent is withdrawn", () => {
        vi.stubEnv("NEXT_PUBLIC_GA_ID", "G-TEST");
        const { jar, win } = stubBrowser({ _ga: "1", _ga_TEST: "2", NEXT_LOCALE: "en" });
        setConsent("rejected");
        expect([...jar.keys()].sort()).toEqual(["NEXT_LOCALE", "cookie_consent"]);
        expect(win["ga-disable-G-TEST"]).toBe(true);
        setConsent("accepted");
        expect(win["ga-disable-G-TEST"]).toBe(false);
    });
});
