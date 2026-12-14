import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale, isLocale } from "@/lib/i18n";

const LOCALE_COOKIE = "NEXT_LOCALE";

function resolveLocale(req: NextRequest): string {
    const cookie = req.cookies.get(LOCALE_COOKIE)?.value;
    if (cookie && isLocale(cookie)) return cookie;

    const accept = req.headers.get("accept-language");
    if (accept) {
        const preferred = accept
            .split(",")
            .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
        const match = preferred.find((code) => (locales as readonly string[]).includes(code));
        if (match) return match;
    }

    return defaultLocale;
}

export function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const hasLocale = locales.some(
        (loc) => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)
    );
    if (hasLocale) return NextResponse.next();

    const locale = resolveLocale(req);
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    // `monitoring` is the Sentry tunnel route (next.config tunnelRoute) — exclude
    // it so the locale redirect never rewrites it once a DSN is active.
    matcher: ["/((?!api|monitoring|_next/static|_next/image|.*\\..*).*)"],
};
