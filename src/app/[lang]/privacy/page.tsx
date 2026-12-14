import type { Metadata } from "next";
import { getMessages, isLocale } from "@/lib/i18n";
import PrivacyClient from "./PrivacyClient";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");

    return {
        title: t.privacy.title,
        description: t.privacy.intro,
        alternates: {
            canonical: `/${lang}/privacy`,
            languages: { en: "/en/privacy", it: "/it/privacy" },
        },
    };
}

export default function Page() {
    return <PrivacyClient />;
}
