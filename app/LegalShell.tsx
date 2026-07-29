import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { legal } from "./legal-config";
import { CookiePreferencesButton } from "./CookieBanner";
import { BackButton } from "./BackButton";

/** Cornice comune alle pagine legali: sobria, senza animazioni. */
export function LegalShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="legal-page">
      <div className="shell">
        <header className="legal-header">
          <Link href="/" className="brand" aria-label="DIMANA — torna all’inizio">
            <Image
              src="/dimana-logo-mark.png"
              alt="DIMANA Digital Creations"
              width={1052}
              height={540}
              unoptimized
            />
          </Link>
          <BackButton />
        </header>

        <article className="legal-body">
          <span className="section-index">Documenti</span>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <p className="legal-updated">Ultimo aggiornamento: {legal.aggiornamento}</p>
          {children}
        </article>

        <footer className="legal-footer">
          <Link href="/privacy">Informativa privacy</Link>
          <Link href="/cookie-policy">Cookie policy</Link>
          <CookiePreferencesButton />
          <span>© {new Date().getFullYear()} DIMANA</span>
        </footer>
      </div>
    </main>
  );
}
