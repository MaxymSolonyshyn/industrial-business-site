// Sentry initialization for the Edge runtime (middleware / proxy, edge routes).
// Loaded from src/instrumentation.ts. Inert until a DSN is provided.
import * as Sentry from "@sentry/nextjs";

const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;

Sentry.init({
    dsn,
    enabled: Boolean(dsn),
    tracesSampleRate: 0.1,
    debug: false,
});
