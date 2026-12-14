"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { useLanguage } from "../language/languageProvider";
import LocaleLink from "../language/localeLink";
import LanguageSwitcher from "../language/languageSwitcher";
import logo from "../../../public/logo.svg";

export default function Header() {
    const { t, lang } = useLanguage();
    const pathname = usePathname();
    const isHome = pathname === `/${lang}`;
    const [menuOpen, setMenuOpen] = useState(false);

    const textColorClass = isHome ? "text-white" : "text-black";
    const borderColorClass = isHome ? "hover:border-white" : "hover:border-black";

    // Mobile-menu routes (mirror the desktop nav — privacy lives in the footer only).
    const links = [
        { href: "/", label: t.nav.home },
        { href: "/services", label: t.nav.services },
        { href: "/products_and_solutions", label: t.nav.products_and_solutions },
        { href: "/about", label: t.about.title },
        { href: "/contacts", label: t.nav.contact },
    ];

    // Close the menu on Escape and lock background scroll while it is open.
    useEffect(() => {
        if (!menuOpen) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };

        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [menuOpen]);

    // Mobile bar title = current page name; on the home page show the brand instead.
    const subPath = pathname.replace(`/${lang}`, "").replace(/^\//, "");
    const titleMap: Record<string, string> = {
        services: t.nav.services,
        products_and_solutions: t.nav.products_and_solutions,
        about: t.about.title,
        contacts: t.nav.contact,
        privacy: t.privacy.title,
    };
    const mobileTitle = isHome ? "INDUSTRIAL CO." : (titleMap[subPath] ?? "INDUSTRIAL CO.");

    return (
        <>
            {/* Desktop / tablet header (>= md) */}
            <header
                className={`absolute top-0 left-1/2 z-50 h-[9.5vh] w-[88.5vw] -translate-x-1/2 border-b-[0.222vh] mobile:hidden ${textColorClass}`}
            >
                <div className="flex h-full w-full flex-row items-center justify-between">
                    <div className="w-[10vw] shrink-0" />

                    <nav
                        aria-label={t.nav.aria_main}
                        className="flex flex-1 flex-row items-center justify-center gap-[5vw]"
                    >
                        <LocaleLink href="/" className={`nav-button ${borderColorClass}`}>
                            {t.nav.home}
                        </LocaleLink>
                        <LocaleLink href="/services" className={`nav-button ${borderColorClass}`}>
                            {t.nav.services}
                        </LocaleLink>
                        <LocaleLink href="/products_and_solutions" className={`nav-button ${borderColorClass}`}>
                            {t.nav.products_and_solutions}
                        </LocaleLink>
                        <LocaleLink href="/about" className={`nav-button ${borderColorClass}`}>
                            {t.about.title}
                        </LocaleLink>
                        <LocaleLink href="/contacts" className={`nav-button ${borderColorClass}`}>
                            {t.nav.contact}
                        </LocaleLink>
                    </nav>

                    <div className="mr-[5vw] flex shrink-0 justify-end">
                        <LanguageSwitcher isHome={isHome} />
                    </div>
                </div>
            </header>

            {/* Mobile header bar (< md): current-page title + hamburger, transparent on home. */}
            <header
                className={`absolute top-0 left-0 z-50 hidden w-full pb-[2vh] mobile:block ${isHome ? "bg-transparent" : "bg-red"}`}
            >
                <div
                    className={`mx-[5.75vw] flex h-[9vh] flex-row items-center justify-between border-b-[0.222vh] ${isHome ? "border-white" : "border-black"}`}
                >
                    <p className={`font-alumni text-[8vw] font-extrabold leading-none ${textColorClass}`}>
                        {mobileTitle}
                    </p>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        aria-label={t.nav.open_menu}
                        aria-expanded={menuOpen}
                        className={`shrink-0 ${textColorClass}`}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                            className="w-[8vw]"
                        >
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Mobile menu overlay (< md): white sheet — brand + close, link list, language pill. */}
            <AnimatePresence>
                {menuOpen && (
                    <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[60] flex flex-col bg-white px-[7vw] pt-[3vh] pb-[5vh] desktop:hidden"
                    >
                        <div className="flex flex-row items-center justify-between">
                            <p className="font-alumni text-[8vw] font-extrabold leading-none text-black">INDUSTRIAL CO.</p>

                            <button
                                type="button"
                                onClick={() => setMenuOpen(false)}
                                aria-label={t.nav.close_menu}
                                className="shrink-0 text-black"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    aria-hidden="true"
                                    className="w-[7vw]"
                                >
                                    <line x1="5" y1="5" x2="19" y2="19" />
                                    <line x1="19" y1="5" x2="5" y2="19" />
                                </svg>
                            </button>
                        </div>

                        <nav
                            aria-label={t.nav.aria_main}
                            className="mt-[3vh] flex flex-col"
                        >
                            {links.map((link) => (
                                <LocaleLink
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="border-b-[0.12vh] border-black/60 py-[1.4vh] font-roboto text-[4.2vw] font-bold text-black"
                                >
                                    {link.label}
                                </LocaleLink>
                            ))}
                        </nav>

                        <div className="flex flex-1 items-center justify-center">
                            <Image src={logo} alt="" className="w-[45vw] h-auto" />
                        </div>

                        <div className="flex justify-center">
                            <LanguageSwitcher isHome={false} />
                        </div>
                    </m.div>
                )}
            </AnimatePresence>
        </>
    );
}
