// Sentry initialization for the browser. The heavy @sentry/nextjs browser SDK is
// loaded ONLY when a public DSN is configured — otherwise it stays out of the
// client bundle entirely, so no unused Sentry JS ships on any page load. Set
// NEXT_PUBLIC_SENTRY_DSN (and rebuild) to activate it.
import type { captureRouterTransitionStart } from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

// Real handler once Sentry is loaded; undefined until then.
let capture: typeof captureRouterTransitionStart | undefined;

// Stable export Next's App Router calls to instrument client-side navigations.
// No-op until (and unless) Sentry actually loads.
export function onRouterTransitionStart(
    ...args: Parameters<typeof captureRouterTransitionStart>
) {
    capture?.(...args);
}

if (dsn) {
    void import("@sentry/nextjs").then((Sentry) => {
        Sentry.init({
            dsn,
            enabled: true,
            tracesSampleRate: 0.1,
            // Session Replay is off by default; enable + set sample rates if wanted later.
            replaysSessionSampleRate: 0,
            replaysOnErrorSampleRate: 0,
            debug: false,
        });
        capture = Sentry.captureRouterTransitionStart;
    });
}
