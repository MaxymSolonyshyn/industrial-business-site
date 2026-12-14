import type { Metadata } from "next";
import { getMessages, isLocale } from "@/lib/i18n";
import ProductsClient from "./ProductsClient";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const t = getMessages(isLocale(lang) ? lang : "en");
    return {
        title: t.metadata.products.title,
        description: t.metadata.products.description,
        alternates: {
            canonical: `/${lang}/products_and_solutions`,
            languages: {
                en: "/en/products_and_solutions",
                it: "/it/products_and_solutions",
            },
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

    return <ProductsClient initialActive={initialActive} />;
}
