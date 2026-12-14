import en from "../../messages/en.json";
import it from "../../messages/it.json";

export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Translation dictionaries keyed by locale. `it` is typed against `en`'s shape. */
export const messages: Record<Locale, typeof en> = { en, it };

export function getMessages(lang: Locale): typeof en {
    return messages[lang];
}

export function isLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value);
}

/** BCP-47 / Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
    en: "en_US",
    it: "it_IT",
};
