import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../LegalShell";
import { legal } from "../legal-config";

export const metadata: Metadata = {
  title: "Informativa privacy — DIMANA",
  description:
    "Come DIMANA tratta i dati personali di chi visita il sito o ci contatta: finalità, basi giuridiche, conservazione e diritti.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Informativa privacy"
      intro="Questa pagina spiega quali dati personali raccogliamo quando visiti il sito o ci scrivi, perché lo facciamo e come puoi intervenire. È resa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR)."
    >
      <section>
        <h2>1. Chi tratta i tuoi dati</h2>
        <p>
          I contitolari del trattamento sono {legal.contitolari.join(", ")},
          persone fisiche che operano congiuntamente attraverso il progetto
          informale DIMANA. Per qualsiasi richiesta relativa ai dati personali
          puoi scrivere a <a href={`mailto:${legal.email}`}>{legal.email}</a>.
        </p>
        <p>
          I contitolari decidono insieme finalità e modalità dei trattamenti
          collegati al sito e ai contatti ricevuti. Hanno individuato l’indirizzo
          e-mail sopra indicato come punto di contatto comune e gestiscono
          congiuntamente le richieste e gli adempimenti; resta fermo il diritto
          di esercitare i propri diritti nei confronti di ciascun contitolare.
        </p>
        <p>
          Non abbiamo nominato un Responsabile della protezione dei dati (DPO):
          non ricorre nessuno dei casi in cui l’articolo 37 del GDPR lo rende
          obbligatorio.
        </p>
      </section>

      <section>
        <h2>2. Quali dati raccogliamo</h2>
        <h3>Dati di navigazione</h3>
        <p>
          I sistemi che fanno funzionare il sito registrano automaticamente
          alcuni dati che i browser trasmettono per loro natura: indirizzo IP,
          data e ora della richiesta, pagina richiesta, tipo di browser e
          sistema operativo. Servono a consegnare le pagine, tenere il sito
          disponibile e difenderlo da abusi e attacchi. Non li usiamo per
          identificare le persone e non li incrociamo con altre informazioni.
        </p>
        <h3>Dati che ci dai tu</h3>
        <p>
          Il sito non contiene moduli di contatto, aree riservate né iscrizioni
          a newsletter. Se ci scrivi via e-mail o tramite Instagram, trattiamo i
          dati contenuti nel messaggio (nome, contatto e ciò che ci racconti del
          tuo progetto) per risponderti e, se andiamo avanti insieme, per
          preparare un preventivo.
        </p>
        <h3>Cookie e strumenti simili</h3>
        <p>
          Il sito usa solo strumenti tecnici necessari e non installa cookie di
          profilazione. Il dettaglio è nella{" "}
          <Link href="/cookie-policy">cookie policy</Link>.
        </p>
      </section>

      <section>
        <h2>3. Perché li trattiamo e con quale base giuridica</h2>
        <ul>
          <li>
            <strong>Far funzionare e proteggere il sito</strong> — legittimo
            interesse a erogare il servizio in sicurezza (art. 6.1.f GDPR).
          </li>
          <li>
            <strong>Rispondere a chi ci contatta</strong> — riscontro a una tua
            richiesta e misure precontrattuali (art. 6.1.b GDPR).
          </li>
          <li>
            <strong>Statistiche di utilizzo</strong>, se e quando le attiveremo —
            solo con il tuo consenso, revocabile in ogni momento (art. 6.1.a
            GDPR).
          </li>
          <li>
            <strong>Obblighi di legge</strong>, ad esempio fiscali e contabili
            in caso di incarico — art. 6.1.c GDPR.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Per quanto tempo li conserviamo</h2>
        <ul>
          <li>
            Log tecnici del server: per il tempo necessario alla sicurezza e
            alla diagnostica, di norma non oltre 12 mesi.
          </li>
          <li>
            Messaggi e scambi con chi ci contatta: fino a 24 mesi dall’ultimo
            contatto, se non nasce un rapporto di lavoro.
          </li>
          <li>
            Documenti legati a un incarico: per i termini previsti dalla legge,
            in genere 10 anni.
          </li>
          <li>Scelta sui cookie: 12 mesi, poi te la richiediamo.</li>
        </ul>
      </section>

      <section>
        <h2>5. Chi può vederli</h2>
        <p>
          I dati non vengono diffusi né venduti. Possono trattarli, come
          responsabili ai sensi dell’articolo 28 del GDPR, i fornitori tecnici di
          cui ci serviamo: il gestore dell’infrastruttura su cui il sito è
          pubblicato ({legal.hosting}), il fornitore della casella di posta e —
          in caso di incarico — i consulenti contabili. Alcuni di questi
          fornitori possono trattare i dati anche fuori dallo Spazio economico
          europeo: in quel caso il trasferimento avviene sulla base delle
          clausole contrattuali standard approvate dalla Commissione europea o
          di una decisione di adeguatezza.
        </p>
        <p>
          Se ci scrivi su Instagram, quella conversazione avviene sulla
          piattaforma di Meta, che tratta i dati come titolare autonomo secondo
          le proprie condizioni.
        </p>
      </section>

      <section>
        <h2>6. I tuoi diritti</h2>
        <p>
          Puoi chiederci in ogni momento l’accesso ai tuoi dati, la rettifica, la
          cancellazione, la limitazione del trattamento e la portabilità, e puoi
          opporti ai trattamenti fondati sul legittimo interesse (articoli 15-22
          GDPR). Dove il trattamento si basa sul consenso, puoi revocarlo senza
          che questo tocchi la liceità di quanto fatto prima.
        </p>
        <p>
          Scrivi a <a href={`mailto:${legal.email}`}>{legal.email}</a>: ti
          rispondiamo entro un mese. Se ritieni che il trattamento violi il
          Regolamento puoi rivolgerti al Garante per la protezione dei dati
          personali (
          <a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">
            garanteprivacy.it
          </a>
          ) o all’autorità del Paese in cui risiedi.
        </p>
      </section>

      <section>
        <h2>7. Altre informazioni</h2>
        <p>
          Il conferimento dei dati è libero: senza i dati di navigazione il sito
          non può esserti consegnato, mentre senza i dati di contatto non
          possiamo risponderti. Non usiamo processi decisionali automatizzati né
          profilazione. Il sito non è rivolto a minori di 14 anni.
        </p>
        <p>
          Se cambieremo strumenti o finalità aggiorneremo questa pagina e la
          data in cima; le modifiche rilevanti verranno segnalate anche tramite
          il banner sui cookie.
        </p>
      </section>
    </LegalShell>
  );
}
