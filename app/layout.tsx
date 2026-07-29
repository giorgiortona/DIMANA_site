import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
import { CookieBanner } from "./CookieBanner";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "DIMANA — Siti web, gestionali e soluzioni informatiche",
    description:
      "Tre competenze, una direzione: siti web, gestionali, database e soluzioni informatiche su misura. Radici pugliesi, progetti ovunque.",
    icons: {
      icon: "/dimana-icon.png",
      shortcut: "/dimana-icon.png",
      apple: "/dimana-icon.png",
    },
    openGraph: {
      title: "DIMANA — Idee ambiziose. Impatto digitale.",
      description:
        "Siti web, gestionali, database e soluzioni informatiche su misura.",
      type: "website",
      locale: "it_IT",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1792,
          height: 1024,
          alt: "DIMANA — Idee ambiziose. Impatto digitale.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "DIMANA — Idee ambiziose. Impatto digitale.",
      description:
        "Siti web, gestionali, database e soluzioni informatiche su misura.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${geist.variable} antialiased`}>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
