import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getMessages, isLocale } from "@/lib/i18n";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");
    return {
        description: t.metadata.site_description,
        alternates: {
            canonical: `/${lang}`,
            languages: { en: "/en", it: "/it" },
        },
    };
}

export default async function Page({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");
    return (
        <>
            <h1 className="sr-only">{t.metadata.home_h1}</h1>
            <HomeClient />
        </>
    );
}
