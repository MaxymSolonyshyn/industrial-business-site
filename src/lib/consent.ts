// Shared cookie-consent store. Both the cookie banner (writes the choice) and
// analytics (reads it, and reacts when it changes) subscribe here, so consent is
// a single source of truth. Client-only: functions touch document.cookie.

export type Consent = "accepted" | "rejected";

export const CONSENT_COOKIE = "cookie_consent";

const listeners = new Set<() => void>();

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

export function hasDecided(): boolean {
    return getConsent() !== null;
}

export function setConsent(value: Consent): void {
    const secure = window.location.protocol === "https:" ? ";secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${value};path=/;max-age=31536000;samesite=lax${secure}`;
    listeners.forEach((l) => l());
}
