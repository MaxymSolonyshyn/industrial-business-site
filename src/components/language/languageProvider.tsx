"use client";

import { createContext, useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { messages, type Locale } from "@/lib/i18n";

type LanguageContextType = {
    lang: Locale;
    t: (typeof messages)["en"];
    changeLang: (lang: Locale) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
    lang,
    children,
}: {
    lang: Locale;
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();

    // Keep the <html lang> attribute in sync with the active route locale.
    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const changeLang = (newLang: Locale) => {
        if (newLang === lang) return;

        // Swap the leading locale segment: /en/services -> /it/services
        const segments = pathname.split("/");
        segments[1] = newLang;
        const nextPath = segments.join("/") || `/${newLang}`;

        // Preserve query string (e.g. ?active=2) without pulling in useSearchParams.
        const query = typeof window !== "undefined" ? window.location.search : "";

        // `Secure` only over HTTPS — avoids breaking the cookie on http dev/LAN.
        const secure = typeof window !== "undefined" && window.location.protocol === "https:" ? ";secure" : "";
        document.cookie = `NEXT_LOCALE=${newLang};path=/;max-age=31536000;samesite=lax${secure}`;
        router.push(nextPath + query);
    };

    return (
        <LanguageContext.Provider
            value={{ lang, t: messages[lang], changeLang }}
        >
            {/* Honour the OS "reduce motion" setting for every framer-motion
                animation on the site (slider, rotated titles, galleries, …). */}
            <MotionConfig reducedMotion="user">
                <LazyMotion features={domMax} strict>
                    {children}
                </LazyMotion>
            </MotionConfig>
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
    return ctx;
}
