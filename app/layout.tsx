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
    "Siti web, pubblicità con l’intelligenza artificiale, software e soluzioni digitali su misura.",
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
    title: "DIMANA: siti web, pubblicità con l’AI e soluzioni digitali",
    description:
      "Siti web su misura, pubblicità con l’intelligenza artificiale, gestionali, automazioni e soluzioni digitali di qualunque tipo. Più di 10 aziende lavorano già con noi.",
    applicationName: "DIMANA",
    keywords: [
      "sviluppo siti web Puglia",
      "pubblicità con intelligenza artificiale",
      "spot AI",
      "gestionali su misura",
      "web app",
      "database",
      "automazioni digitali",
      "creazione Reel Instagram",
      "video TikTok personalizzati",
      "contenuti social intelligenza artificiale",
      "AI imagery",
      "video AI cinematografici",
      "direzione creativa AI",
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
      title: "DIMANA: fatti guardare.",
      description:
        "Siti web, pubblicità con l’intelligenza artificiale e soluzioni digitali di qualunque tipo.",
      type: "website",
      locale: "it_IT",
      siteName: "DIMANA",
      url: canonicalOrigin,
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "DIMANA: fatti guardare.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "DIMANA: fatti guardare.",
      description:
        "Siti web, pubblicità con l’intelligenza artificiale e soluzioni digitali di qualunque tipo.",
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
