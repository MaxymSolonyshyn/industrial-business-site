import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const nextConfig: NextConfig = {
    allowedDevOrigins: ['192.168.1.197'],
};

// Sentry build-time wrapper. Source-map upload is skipped automatically until
// SENTRY_ORG / SENTRY_PROJECT / SENTRY_AUTH_TOKEN are set, so the build works
// with no Sentry account configured.
export default withSentryConfig(nextConfig, {
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    authToken: process.env.SENTRY_AUTH_TOKEN,
    silent: !process.env.CI,
    // Route browser Sentry requests through the app to dodge ad-blockers.
    tunnelRoute: "/monitoring",
});
