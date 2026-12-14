"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "../language/languageProvider";
import LocaleLink from "../language/localeLink";
import { openConsentSettings } from "@/lib/consent";

export default function Footer() {
    const { t, lang } = useLanguage();

    const pathname = usePathname();
    const colorClass = pathname === `/${lang}` ? "bg-red" : "bg-black";

    return (
        <footer
            aria-label={t.footer.aria_footer}
            className={`h-auto w-full px-[5.5vw] pt-[1vh] pb-[2vh] transition-colors duration-300 mobile:px-[7vw] mobile:pt-[3vh] mobile:pb-[4vh] ${colorClass}`}
        >
            {/* Desktop / tablet (>= md): two-column layout, logo+legal left, nav right. */}
            <div className="flex w-full flex-row justify-between mobile:hidden">
                <div>
                    <p className="logo-text">INDUSTRIAL CO.</p>

                    <div className="py-[2vh]">
                        <div className="flex flex-row gap-[0.444vw]">
                            <p className="footer px-0">{t.footer.vat_number}</p>
                            <p className="footer px-0">{t.footer.vat_value}</p>
                        </div>

                        <div className="flex flex-row gap-[0.444vw]">
                            <p className="footer px-0">{t.footer.rea}</p>
                            <p className="footer px-0">{t.footer.rea_value}</p>
                        </div>

                        <div className="flex flex-row gap-[0.444vw]">
                            <p className="footer px-0">{t.footer.capitale_sociale}</p>
                            <p className="footer px-0">{t.footer.capitale_sociale_value}</p>
                        </div>

                        <div className="flex flex-row gap-[0.444vw]">
                            <p className="footer px-0">{t.footer.registered_office}</p>
                            <p className="footer px-0">{t.footer.office_value}</p>
                        </div>

                        <button type="button" onClick={openConsentSettings} className="footer footer-hover px-0 cursor-pointer">
                            {t.footer.cookie_settings}
                        </button>
                    </div>
                </div>

                <nav className="mt-[2vh] flex flex-row gap-[2.111vw]" aria-label={t.footer.aria_footer_nav}>
                    <LocaleLink href="/" className="footer footer-hover">
                        {t.nav.home}
                    </LocaleLink>
                    <LocaleLink href="/services" className="footer footer-hover">
                        {t.nav.services}
                    </LocaleLink>
                    <LocaleLink href="/products_and_solutions" className="footer footer-hover">
                        {t.nav.products_and_solutions}
                    </LocaleLink>
                    <LocaleLink href="/about" className="footer footer-hover">
                        {t.about.title}
                    </LocaleLink>
                    <LocaleLink href="/contacts" className="footer footer-hover">
                        {t.nav.contact}
                    </LocaleLink>
                    <LocaleLink href="/privacy" className="footer footer-hover">
                        {t.privacy.title}
                    </LocaleLink>
                </nav>
            </div>

            {/* Mobile (< md): stacked — logo + scroll-to-top over an underline, nav column, legal. */}
            <div className="hidden mobile:block">
                <div className="flex  items-center justify-between border-b-[0.15vh] border-white pb-[1.5vh]">
                    <p className="logo-text text-[8.5vw]">INDUSTRIAL CO.</p>
                </div>

                <nav
                    className="mt-[2vh] flex flex-col items-start gap-[1.8vh]"
                    aria-label={t.footer.aria_footer_nav}
                >
                    <LocaleLink href="/" className="footer footer-hover h-auto px-0 text-[4.5vw]">
                        {t.nav.home}
                    </LocaleLink>
                    <LocaleLink href="/services" className="footer footer-hover h-auto px-0 text-[4.5vw]">
                        {t.nav.services}
                    </LocaleLink>
                    <LocaleLink href="/products_and_solutions" className="footer footer-hover h-auto px-0 text-[4.5vw]">
                        {t.nav.products_and_solutions}
                    </LocaleLink>
                    <LocaleLink href="/about" className="footer footer-hover h-auto px-0 text-[4.5vw]">
                        {t.about.title}
                    </LocaleLink>
                    <LocaleLink href="/contacts" className="footer footer-hover h-auto px-0 text-[4.5vw]">
                        {t.nav.contact}
                    </LocaleLink>
                    <LocaleLink href="/privacy" className="footer footer-hover h-auto px-0 text-[4.5vw]">
                        {t.privacy.title}
                    </LocaleLink>
                    <button type="button" onClick={openConsentSettings} className="footer footer-hover h-auto px-0 text-[4.5vw] cursor-pointer">
                        {t.footer.cookie_settings}
                    </button>
                </nav>

                <div className="mt-[6vh] flex flex-col gap-[0.8vh]">
                    <div className="flex flex-row gap-[1.5vw]">
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.vat_number}</p>
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.vat_value}</p>
                    </div>

                    <div className="flex flex-row gap-[1.5vw]">
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.rea}</p>
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.rea_value}</p>
                    </div>

                    <div className="flex flex-row gap-[1.5vw]">
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.capitale_sociale}</p>
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.capitale_sociale_value}</p>
                    </div>

                    <div className="flex flex-row gap-[1.5vw]">
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.registered_office}</p>
                        <p className="footer h-auto px-0 text-[3.2vw]">{t.footer.office_value}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
