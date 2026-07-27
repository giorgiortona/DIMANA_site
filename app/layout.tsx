import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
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
    title: "DIMANA — Digital Creations in Puglia",
    description:
      "Tre competenze, una direzione: soluzioni digitali su misura per le attività pugliesi.",
    icons: {
      icon: "/dimana-icon.png",
      shortcut: "/dimana-icon.png",
      apple: "/dimana-icon.png",
    },
    openGraph: {
      title: "DIMANA — Idee locali. Impatto digitale.",
      description:
        "Siti web, identità e soluzioni digitali pensate in Puglia.",
      type: "website",
      locale: "it_IT",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1792,
          height: 1024,
          alt: "DIMANA — Idee locali. Impatto digitale.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "DIMANA — Idee locali. Impatto digitale.",
      description:
        "Siti web, identità e soluzioni digitali pensate in Puglia.",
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
      <body className={`${geist.variable} antialiased`}>{children}</body>
    </html>
  );
}
