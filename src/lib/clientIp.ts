// Key for rate limiting. These headers are only trustworthy when the platform sets them:
// Vercel overwrites both, while elsewhere a client can send any value and dodge the limit.
// So off Vercel every request shares one bucket. On another host, adapt this to the
// header its reverse proxy sets.
export function clientIp(req: Request): string {
    if (!process.env.VERCEL) return "local";

    return (
        req.headers.get("x-real-ip")?.trim() ||
        req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
        "local"
    );
}
