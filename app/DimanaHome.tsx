import Link from "next/link";
import { AiStage } from "./AiStage";
import { disciplines, faqs, instagramUrl, method } from "./content";
import { CookiePreferencesButton } from "./CookieBanner";
import { FinalStage } from "./FinalStage";
import { FormsStage } from "./FormsStage";
import { SiteHeader } from "./SiteHeader";
import { SitesStage } from "./SitesStage";
import { SmoothScroll } from "./SmoothScroll";

export function DimanaHome() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main>
        <FormsStage />
        <SitesStage />
        <AiStage />

        <section className="calm" id="studio" data-tone="paper">
          <h2 className="display">Tre teste.<br />Un progetto: il tuo.</h2>
          <ul className="disciplines">
            {disciplines.map((discipline) => (
              <li key={discipline.title}>
                <h3>{discipline.title}</h3>
                <p>{discipline.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="calm" id="metodo" data-tone="paper">
          <h2 className="display">Dal primo caffè al primo click.</h2>
          <ol className="method">
            {method.map((phase) => (
              <li key={phase.title}>
                <h3>{phase.title}</h3>
                <p>{phase.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="calm calm-split" id="faq" data-tone="paper">
          <h2 className="display">Domande semplici, risposte chiare.</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <FinalStage />
      </main>

      <footer className="site-footer" data-tone="blue">
        <p>© {new Date().getFullYear()} DIMANA. Radici pugliesi, progetti ovunque.</p>
        <div className="footer-links">
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/cookie-policy">Cookie</Link>
          <CookiePreferencesButton />
        </div>
      </footer>
    </>
  );
}
