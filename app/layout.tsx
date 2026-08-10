import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
import { CookieBanner } from "./CookieBanner";
import "./globals.css";

const canonicalOrigin = "https://dimana.it";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DIMANA",
  url: canonicalOrigin,
  logo: `${canonicalOrigin}/dimana-logo.png`,
  image: `${canonicalOrigin}/og.png`,
  description:
    "Siti web, gestionali, software e contenuti social con intelligenza artificiale su misura.",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Puglia",
  },
  sameAs: ["https://www.instagram.com/dimana.digitalcreations/"],
};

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
    metadataBase: new URL(canonicalOrigin),
    title: "DIMANA — Siti web, gestionali e soluzioni informatiche",
    description:
      "Siti web, gestionali, database, Reel, video TikTok e contenuti social con intelligenza artificiale su misura.",
    applicationName: "DIMANA",
    keywords: [
      "sviluppo siti web Puglia",
      "gestionali su misura",
      "web app",
      "database",
      "automazioni digitali",
      "creazione Reel Instagram",
      "video TikTok personalizzati",
      "contenuti social intelligenza artificiale",
      "DIMANA",
    ],
    authors: [{ name: "DIMANA", url: canonicalOrigin }],
    creator: "DIMANA",
    publisher: "DIMANA",
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/dimana-icon.png",
      shortcut: "/dimana-icon.png",
      apple: "/dimana-icon.png",
    },
    openGraph: {
      title: "DIMANA — Idee ambiziose. Impatto digitale.",
      description:
        "Siti web, software e contenuti social con intelligenza artificiale su misura.",
      type: "website",
      locale: "it_IT",
      siteName: "DIMANA",
      url: canonicalOrigin,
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
        "Siti web, software e contenuti social con intelligenza artificiale su misura.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
