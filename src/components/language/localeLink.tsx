"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "./languageProvider";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
    href: string;
};

/**
 * Drop-in replacement for next/link that prefixes internal hrefs with the active
 * locale segment (`/en`, `/it`). External links (`http…`) and pure hashes are
 * passed through untouched.
 */
export default function LocaleLink({ href, ...props }: LocaleLinkProps) {
    const { lang } = useLanguage();

    const localized =
        !href.startsWith("/")
            ? href
            : href === "/"
                ? `/${lang}`
                : href.startsWith("/#")
                    ? `/${lang}${href.slice(1)}`
                    : `/${lang}${href}`;

    return <Link href={localized} {...props} />;
}
