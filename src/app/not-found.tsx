import Link from "next/link";
import { cookies } from "next/headers";
import { getMessages, isLocale, defaultLocale } from "@/lib/i18n";
import { fontVariables } from "@/lib/fonts";

// Root 404 boundary. Unmatched URLs fall through to here and Next serves it with a
// real HTTP 404 (a catch-all route that calls notFound() instead soft-404s as 200,
// so we deliberately do NOT use one). It renders outside the [lang] layout, so
// there's no LanguageProvider — we resolve the language from the NEXT_LOCALE cookie
// to localize the page.
export default async function NotFound() {
    const cookieStore = await cookies();
    const raw = cookieStore.get("NEXT_LOCALE")?.value;
    const locale = raw && isLocale(raw) ? raw : defaultLocale;
    const e = getMessages(locale).error_pages.not_found;

    return (
        <html lang={locale} className={fontVariables}>
            <body>
                <main className="flex h-screen w-full flex-col items-center justify-center bg-white px-[6vw] text-center">
                    <p className="font-alumni font-extrabold text-red text-[24vh] leading-none">404</p>
                    <h1 className="font-alumni font-extrabold text-black text-[7vh] leading-none mt-[2vh]">
                        {e.title}
                    </h1>
                    <p className="font-roboto font-semibold text-black text-[2.444vh] mt-[2vh] w-[50vw] max-w-full">
                        {e.message}
                    </p>
                    <Link
                        href={`/${locale}`}
                        className="font-roboto font-semibold text-white bg-red hover:bg-secondary-red transition-colors duration-200 rounded-[0.222vw] px-[1vw] py-[1.5vh] mt-[5vh]"
                    >
                        {e.home}
                    </Link>
                </main>
            </body>
        </html>
    );
}
