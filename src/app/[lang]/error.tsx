"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/language/languageProvider";

// Runtime-error boundary for the /[lang] segment. Must be a Client Component.
// The layout (with LanguageProvider) sits above this boundary, so useLanguage works.
export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const { t } = useLanguage();
    const e = t.error_pages.error;

    useEffect(() => {
        // Surface the error for logging / future monitoring (e.g. Sentry).
        console.error(error);
    }, [error]);

    return (
        <main className="flex h-screen w-full flex-col items-center justify-center gap-[3vh] bg-white px-[6vw] text-center">
            <h1 className="regular-header">{e.title}</h1>
            <p className="regular-text w-[50vw] max-w-full">{e.message}</p>
            <button type="button" onClick={reset} className="slide-button w-fit">
                {e.retry}
            </button>
        </main>
    );
}
