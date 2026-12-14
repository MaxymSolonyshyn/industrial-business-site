"use client";

import { useLanguage } from "./languageProvider";
import { m } from "framer-motion";

const LANGUAGES = [
    { code: "en", label: "ENG" },
    { code: "it", label: "IT" },
] as const;

interface LanguageSwitcherProps {
    isHome?: boolean;
}

export default function LanguageSwitcher({ isHome = true }: LanguageSwitcherProps) {
    const { changeLang, lang, t } = useLanguage();

    const borderClass = isHome ? "border-white" : "border-black";
    const bgMotionClass = isHome ? "bg-white" : "bg-black";

    return (
        <div
            className={`flex flex-row overflow-hidden rounded-[0.199vw] border-[0.111vh] transition-colors duration-300 mobile:w-full mobile:rounded-[2vw] mobile:border-[0.2vh] ${borderClass}`}
        >
            {LANGUAGES.map((l) => {
                const isActive = lang === l.code;

                const textColor = isHome
                    ? (isActive ? "text-black" : "text-white hover:text-white/80")
                    : (isActive ? "text-white" : "text-black hover:text-black/80");

                return (
                    <button
                        key={l.code}
                        type="button"
                        onClick={() => changeLang(l.code)}
                        lang={l.code}
                        aria-pressed={isActive}
                        aria-label={t.language[`aria_switch_${l.code}`]}
                        className={`ls-button relative z-10 cursor-pointer px-[0.5vw] py-[1vh] transition-colors duration-300 mobile:flex-1 mobile:py-[1.6vh] mobile:text-[4vw] ${textColor}`}
                    >
                        <span className="relative z-10">{l.label}</span>

                        {isActive && (
                            <m.div
                                layoutId="active-language-bg"
                                className={`absolute inset-0 z-0 ${bgMotionClass}`}
                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
}