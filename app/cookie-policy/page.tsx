import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../LegalShell";
import { legal } from "../legal-config";

export const metadata: Metadata = {
  title: "Cookie policy — DIMANA",
  description:
    "Quali cookie e strumenti di memorizzazione usa il sito DIMANA, a cosa servono e come cambiare la propria scelta.",
  alternates: { canonical: "/cookie-policy" },
  robots: { index: true, follow: true },
};

export default function CookiePolicyPage() {
  return (
    <LegalShell
      title="Cookie policy"
      intro="Qui trovi cosa viene salvato sul tuo dispositivo mentre navighi, perché, e come cambiare idea. Vale insieme all’informativa privacy."
    >
      <section>
        <h2>1. Cosa sono</h2>
        <p>
          I cookie sono piccoli file che un sito salva nel browser; tecnologie
          simili, come il <em>local storage</em>, funzionano allo stesso modo e
          seguono le stesse regole. Possono servire a far funzionare il sito
          (tecnici) oppure a misurare l’utilizzo o a seguirti tra siti diversi
          (statistici e di profilazione).
        </p>
      </section>

      <section>
        <h2>2. Cosa usiamo noi</h2>
        <p>
          Oggi questo sito <strong>non installa cookie di profilazione</strong>,
          non incorpora widget di terze parti e non carica caratteri, mappe o
          video da domini esterni: tutto ciò che vedi arriva dal nostro dominio.
          L’unica cosa che salviamo è la tua scelta sui cookie.
        </p>

        <div className="legal-table">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Tipo</th>
                <th>A cosa serve</th>
                <th>Durata</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Nome">dimana:consenso-cookie</td>
                <td data-label="Tipo">Tecnico (local storage)</td>
                <td data-label="A cosa serve">
                  Ricorda la scelta fatta nel banner, così non te la chiediamo a
                  ogni visita.
                </td>
                <td data-label="Durata">12 mesi</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Gli strumenti tecnici non richiedono consenso: senza di loro il sito
          non potrebbe funzionare o ricordare che hai già risposto.
        </p>
      </section>

      <section>
        <h2>3. Statistiche, se le attiveremo</h2>
        <p>
          Potremmo introdurre uno strumento di statistica per capire quali
          pagine sono utili. Verrà caricato <strong>solo</strong> dopo un tuo
          consenso esplicito dato dal banner, e questa pagina verrà aggiornata
          con nome del servizio, dati raccolti e durata prima che ciò accada.
          Finché rifiuti, o finché non scegli, non viene caricato nulla.
        </p>
      </section>

      <section>
        <h2>4. Come cambiare idea</h2>
        <p>
          Puoi rivedere la tua scelta in qualsiasi momento con il link{" "}
          <strong>Preferenze cookie</strong>, che trovi in fondo a ogni pagina:
          riapre il banner e ti permette di dare o togliere il consenso.
        </p>
        <p>
          Puoi anche intervenire dal browser, che consente di bloccare o
          cancellare i cookie e i dati dei siti: le istruzioni sono nelle
          impostazioni di Chrome, Safari, Firefox ed Edge, alla voce privacy.
          Cancellando i dati del sito sparirà anche la tua scelta e il banner
          ricomparirà.
        </p>
      </section>

      <section>
        <h2>5. Chi contattare</h2>
        <p>
          Per qualsiasi domanda su questa pagina scrivi a{" "}
          <a href={`mailto:${legal.email}`}>{legal.email}</a>. Trovi il quadro
          completo dei trattamenti, dei tempi di conservazione e dei tuoi diritti
          nell’<Link href="/privacy">informativa privacy</Link>.
        </p>
      </section>
    </LegalShell>
  );
}
