"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "../language/languageProvider";
import LocaleLink from "../language/localeLink";
import { subscribeConsent, hasDecided, setConsent } from "@/lib/consent";

export default function CookieBanner() {
    const { t } = useLanguage();

    // Server snapshot returns `true` so nothing renders during SSR / first paint
    // (no hydration mismatch); useSyncExternalStore re-renders with the real
    // cookie value on the client.
    const decided = useSyncExternalStore(subscribeConsent, hasDecided, () => true);

    if (decided) return null;

    return (
        <div
            role="dialog"
            aria-label={t.cookie_banner.text}
            className="fixed bottom-0 left-0 z-[1000] w-full bg-black px-[5.5vw] py-[2.2vh] shadow-[0_-2px_8px_#00000040] mobile:px-[6vw] mobile:py-[3vh]"
        >
            <div className="flex flex-row items-center justify-between gap-[2vw] mobile:flex-col mobile:items-stretch mobile:gap-[2.2vh]">
                <p className="font-roboto text-small-text text-white leading-[2.2vh] max-w-[62vw] mobile:max-w-full mobile:text-[3.8vw] mobile:leading-[2.6vh]">
                    {t.cookie_banner.text}{" "}
                    <LocaleLink href="/privacy" className="underline transition-opacity hover:opacity-70">
                        {t.cookie_banner.policy_link}
                    </LocaleLink>
                </p>

                <div className="flex flex-row gap-[1vw] whitespace-nowrap mobile:gap-[3vw]">
                    <button
                        onClick={() => setConsent("rejected")}
                        className="rounded-[0.222vw] border border-white px-[1.3vw] py-[0.8vh] font-roboto text-small-text text-white transition-colors hover:bg-white hover:text-black mobile:flex-1 mobile:rounded-[1.5vw] mobile:px-[4vw] mobile:py-[1.4vh] mobile:text-[4vw]"
                    >
                        {t.cookie_banner.reject}
                    </button>
                    <button
                        onClick={() => setConsent("accepted")}
                        className="rounded-[0.222vw] bg-red px-[1.3vw] py-[0.8vh] font-roboto text-small-text text-white transition-colors hover:bg-secondary-red mobile:flex-1 mobile:rounded-[1.5vw] mobile:px-[4vw] mobile:py-[1.4vh] mobile:text-[4vw]"
                    >
                        {t.cookie_banner.accept}
                    </button>
                </div>
            </div>
        </div>
    );
}
