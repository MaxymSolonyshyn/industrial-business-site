import React from "react";
import "./globals.css";
import { Alumni_Sans, Roboto } from "next/font/google";

const alumniSans = Alumni_Sans({
    subsets: ["latin"],
    variable: "--font-alumni",
    display: "swap",
});

const roboto = Roboto({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600"],
    variable: "--font-roboto",
    display: "swap",
});

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${alumniSans.variable} ${roboto.variable}`}>
            <body>{children}</body>
        </html>
    );
}
