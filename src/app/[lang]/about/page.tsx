import type { Metadata } from "next";
import { getMessages, isLocale } from "@/lib/i18n";
import AboutClient from "./AboutClient";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");
    return {
        title: t.metadata.about.title,
        description: t.metadata.about.description,
        alternates: {
            canonical: `/${lang}/about`,
            languages: { en: "/en/about", it: "/it/about" },
        },
    };
}

export default function Page() {
    return <AboutClient />;
}
