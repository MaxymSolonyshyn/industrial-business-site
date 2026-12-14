import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/language/languageProvider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import CookieBanner from "@/components/layout/cookieBanner";
import GoogleAnalytics from "@/components/layout/googleAnalytics";
import { siteConfig } from "@/lib/site";
import { getMessages, locales, isLocale, ogLocale, type Locale } from "@/lib/i18n";
import { fontVariables } from "@/lib/fonts";

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    const t = getMessages(locale);
    const titleDefault = t.metadata.site_title;
    const description = t.metadata.site_description;

    return {
        metadataBase: new URL(siteConfig.url),
        title: {
            default: titleDefault,
            template: `%s | ${siteConfig.name}`,
        },
        description,
        keywords: [...siteConfig.keywords],
        applicationName: siteConfig.name,
        authors: [{ name: siteConfig.name }],
        creator: siteConfig.name,
        publisher: siteConfig.name,
        alternates: {
            canonical: `/${locale}`,
            languages: {
                en: "/en",
                it: "/it",
            },
        },
        openGraph: {
            type: "website",
            siteName: siteConfig.name,
            title: titleDefault,
            description,
            url: `${siteConfig.url}/${locale}`,
            locale: ogLocale[locale],
            alternateLocale: Object.values(ogLocale).filter(
                (l) => l !== ogLocale[locale]
            ),
        },
        twitter: {
            card: "summary_large_image",
            title: titleDefault,
            description,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
    };
}

export default async function LangLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        description: getMessages(lang).metadata.site_description,
        email: siteConfig.email,
        telephone: siteConfig.telephone,
        address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.address.street,
            postalCode: siteConfig.address.postalCode,
            addressLocality: siteConfig.address.city,
            addressRegion: siteConfig.address.region,
            addressCountry: siteConfig.address.country,
        },
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            email: siteConfig.email,
            telephone: siteConfig.telephone,
        },
    };

    return (
        <html lang={lang} className={fontVariables}>
            <body>
                <LanguageProvider lang={lang}>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                    />
                    <Header />
                    {children}
                    <Footer />
                    <CookieBanner />
                    <GoogleAnalytics />
                </LanguageProvider>
            </body>
        </html>
    );
}
