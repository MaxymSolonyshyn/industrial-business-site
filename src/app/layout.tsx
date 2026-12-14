import React from "react";
import "./globals.css";

// <html> and <body> are rendered one level down, where the locale is known:
// by [lang]/layout.tsx for pages and by not-found.tsx for unmatched URLs.
export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
