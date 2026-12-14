import type { MetadataRoute } from "next";
import { siteConfig, routes } from "@/lib/site";
import { locales, defaultLocale } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const entries: MetadataRoute.Sitemap = [];

    for (const route of routes) {
        const path = route ? `/${route}` : "";

        for (const locale of locales) {
            entries.push({
                url: `${siteConfig.url}/${locale}${path}`,
                lastModified: now,
                changeFrequency: "monthly",
                priority: route === "" ? 1 : 0.8,
                alternates: {
                    languages: {
                        ...Object.fromEntries(
                            locales.map((l) => [l, `${siteConfig.url}/${l}${path}`])
                        ),
                        "x-default": `${siteConfig.url}/${defaultLocale}${path}`,
                    },
                },
            });
        }
    }

    return entries;
}
