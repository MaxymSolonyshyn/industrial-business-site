"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { subscribeConsent, getConsent } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// Loads Google Analytics ONLY after the visitor accepts analytics cookies in the
// banner, and reacts live if that choice changes. Inert until NEXT_PUBLIC_GA_ID
// is set. The server / first-paint snapshot is null, so nothing renders during
// SSR; the client then reads the real cookie.
export default function GoogleAnalytics() {
    const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);

    if (!GA_ID || consent !== "accepted") return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}', { anonymize_ip: true });
                `}
            </Script>
        </>
    );
}
