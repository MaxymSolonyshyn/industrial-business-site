"use client";

import { useLanguage } from "@/components/language/languageProvider";

// Route-level Suspense fallback, shown while a segment under /[lang] streams in.
// Renders inside [lang]/layout, so LanguageProvider (and Header/Footer) are present.
export default function Loading() {
    const { t } = useLanguage();

    return (
        <div className="flex h-screen w-full items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-[2vh]">
                <div
                    className="h-[6vh] w-[6vh] animate-spin rounded-full border-[0.4vh] border-gray border-t-red"
                    role="status"
                    aria-label={t.error_pages.loading}
                />
                <p className="regular-text">{t.error_pages.loading}</p>
            </div>
        </div>
    );
}
