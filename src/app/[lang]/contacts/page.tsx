import type { Metadata } from "next";
import { getMessages, isLocale } from "@/lib/i18n";
import ContactsClient from "./ContactsClient";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");
    return {
        title: t.metadata.contacts.title,
        description: t.metadata.contacts.description,
        alternates: {
            canonical: `/${lang}/contacts`,
            languages: { en: "/en/contacts", it: "/it/contacts" },
        },
    };
}

export default function Page() {
    return <ContactsClient />;
}
