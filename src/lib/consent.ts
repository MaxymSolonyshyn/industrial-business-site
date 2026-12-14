// Shared cookie-consent store. Both the cookie banner (writes the choice) and
// analytics (reads it, and reacts when it changes) subscribe here, so consent is
// a single source of truth. Client-only: functions touch document.cookie.

export type Consent = "accepted" | "rejected";

export const CONSENT_COOKIE = "cookie_consent";

const listeners = new Set<() => void>();

// True while the visitor has reopened the banner to change an earlier choice.
let settingsOpen = false;

export function subscribeConsent(callback: () => void): () => void {
    listeners.add(callback);
    return () => listeners.delete(callback);
}

export function getConsent(): Consent | null {
    if (typeof document === "undefined") return null;
    const match = document.cookie
        .split("; ")
        .find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
    if (!match) return null;
    const value = match.split("=")[1];
    return value === "accepted" || value === "rejected" ? value : null;
}

export function isBannerVisible(): boolean {
    return settingsOpen || getConsent() === null;
}

export function openConsentSettings(): void {
    settingsOpen = true;
    listeners.forEach((l) => l());
}

// GA keeps running after its script has loaded, so it also needs its own opt-out flag.
function applyAnalyticsChoice(value: Consent): void {
    const id = process.env.NEXT_PUBLIC_GA_ID;
    if (id) (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = value !== "accepted";
    if (value === "accepted") return;

    // GA may have set its cookies on the host or on any parent domain.
    const labels = window.location.hostname.split(".");
    const domains = ["", ...labels.slice(0, -1).map((_, i) => `;domain=.${labels.slice(i).join(".")}`)];

    for (const cookie of document.cookie.split("; ")) {
        const name = cookie.split("=")[0];
        if (!name.startsWith("_ga")) continue;
        for (const domain of domains) {
            document.cookie = `${name}=;path=/;max-age=0${domain}`;
        }
    }
}

export function setConsent(value: Consent): void {
    const secure = window.location.protocol === "https:" ? ";secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${value};path=/;max-age=31536000;samesite=lax${secure}`;
    applyAnalyticsChoice(value);
    settingsOpen = false;
    listeners.forEach((l) => l());
}
