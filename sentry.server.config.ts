// Sentry initialization for the Node.js server runtime.
// Loaded from src/instrumentation.ts. Inert until a DSN is provided, so the app
// runs normally with no Sentry account configured.
import * as Sentry from "@sentry/nextjs";

const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;

Sentry.init({
    dsn,
    enabled: Boolean(dsn),
    // Performance tracing — keep low for a marketing site; raise if needed.
    tracesSampleRate: 0.1,
    // Set to true temporarily to debug the SDK setup.
    debug: false,
});
