import type { Metadata } from "next";
import { getMessages, isLocale } from "@/lib/i18n";
import ServicesClient from "./ServicesClient";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");
    return {
        title: t.metadata.services.title,
        description: t.metadata.services.description,
        alternates: {
            canonical: `/${lang}/services`,
            languages: { en: "/en/services", it: "/it/services" },
        },
    };
}

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{ active?: string | string[] }>;
}) {
    const { active } = await searchParams;
    const raw = Array.isArray(active) ? active[0] : active;
    const initialActive = raw ? parseInt(raw, 10) : 0;

    return <ServicesClient initialActive={initialActive} />;
}
