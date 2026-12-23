/** Tutti i testi della home stanno qui: per cambiare una frase basta questo file. */

export const instagramUrl = "https://www.instagram.com/dimana.digitalcreations/";

export type Tone = "paper" | "blue" | "ink";

export const navItems = [
  { href: "#siti", label: "Siti web" },
  { href: "#pubblicita", label: "Pubblicità AI" },
  { href: "#soluzioni", label: "Soluzioni" },
  { href: "#studio", label: "Studio" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Le tappe della prima scena. L'ordine corrisponde a quello delle forme
 * in `particle-shapes.ts`: stella, sito, play, database, nodo, 10+.
 */
export const steps: { id?: string; tone: Tone; title: string[]; text: string }[] = [
  {
    tone: "paper",
    title: ["Fatti", "guardare."],
    text: "Siti web, pubblicità con l’intelligenza artificiale e soluzioni digitali di qualunque tipo. Per chi non è nato per passare inosservato.",
  },
  {
    tone: "blue",
    title: ["Siti che restano", "in testa."],
    text: "Veloci, su misura, mai uguali a quelli degli altri. Chi arriva capisce subito chi sei e sa già cosa fare dopo.",
  },
  {
    tone: "ink",
    title: ["Spot impossibili", "da girare."],
    text: "Immagini, video e campagne create con l’intelligenza artificiale e dirette da noi. Se lo puoi immaginare, lo puoi mandare in onda.",
  },
  {
    id: "soluzioni",
    tone: "paper",
    title: ["Software che", "lavora per te."],
    text: "Gestionali, database, web app, automazioni e integrazioni. Tu torni a fare il tuo mestiere, al resto pensa lui.",
  },
  {
    tone: "blue",
    title: ["Non esiste?", "Lo inventiamo."],
    text: "Portaci il problema, non la lista delle funzioni. La soluzione digitale giusta la troviamo noi, di qualunque tipo sia.",
  },
  {
    tone: "ink",
    title: ["Più di 10 aziende", "già con noi."],
    text: "Lidi, pizzerie, officine, piattaforme per le imprese. Mestieri diversi, stessa fame di farsi notare.",
  },
];

export const sites: {
  name: string;
  text: string;
  /** La prima riempie gli schermi larghi; sui telefoni si impilano tutte e tre. */
  images: [string, string, string];
  url?: string;
}[] = [
  {
    name: "Bagnomaria",
    text: "Lido e cucina sul mare, Santa Maria al Bagno",
    images: [
      "/showcase/placeholder-01.jpg",
      "/showcase/placeholder-02.jpg",
      "/showcase/placeholder-03.jpg",
    ],
  },
  {
    name: "Pizza & Co",
    text: "Pizzeria artigianale, Lecce",
    images: [
      "/showcase/placeholder-04.jpg",
      "/showcase/placeholder-05.jpg",
      "/showcase/placeholder-06.jpg",
    ],
    url: "https://pizzaecolecce.it/",
  },
  {
    name: "Officine Mandolfo",
    text: "Catalogo e configuratore di macchine agricole",
    images: [
      "/showcase/placeholder-07.jpg",
      "/showcase/placeholder-08.jpg",
      "/showcase/placeholder-09.jpg",
    ],
  },
  {
    name: "AIMANA",
    text: "Piattaforma AI per la finanza delle PMI",
    images: [
      "/showcase/placeholder-10.jpg",
      "/showcase/placeholder-11.jpg",
      "/showcase/placeholder-12.jpg",
    ],
  },
];

export const aiLines = ["Nessun set.", "Nessuna troupe.", "Nessun limite."];

export const aiFormats = [
  {
    title: "Immagini",
    text: "Prodotti, campagne e ambientazioni dall’estetica editoriale, costruite intorno al tuo brand.",
  },
  {
    title: "Video",
    text: "Spot e contenuti social cinematografici, con scene che nessuna produzione potrebbe girare.",
  },
  {
    title: "Direzione creativa",
    text: "L’AI genera qualsiasi cosa. Noi sappiamo cosa vale la pena creare.",
  },
];

/**
 * Filmato a tutto schermo della sezione pubblicità (percorso sotto `public/`).
 * Finché è `null` lo sfondo è generato in tempo reale dal browser.
 */
export const AI_FILM_SRC: string | null = null;

export const disciplines = [
  { title: "Ingegneria", text: "Tecnologia solida e veloce, costruita per durare." },
  { title: "Strategia legale", text: "Scelte digitali chiare, responsabili e senza zone grigie." },
  { title: "Visione business", text: "Ogni soluzione deve avere un senso anche per i numeri." },
];

export const method = [
  { title: "Ascoltiamo", text: "Partiamo dalla tua attività, non da un template." },
  { title: "Disegniamo", text: "Mettiamo ordine a messaggi, funzioni e priorità." },
  { title: "Costruiamo", text: "Sviluppiamo, animiamo e rifiniamo ogni dettaglio." },
  { title: "Facciamo crescere", text: "Misuriamo, miglioriamo e restiamo presenti." },
];

export const faqs = [
  {
    question: "Fate solo siti web?",
    answer:
      "No. Il sito è spesso il punto di partenza, ma creiamo anche pubblicità con l’intelligenza artificiale, gestionali su misura, database, web app, integrazioni e automazioni.",
  },
  {
    question: "Che tipo di pubblicità realizzate con l’intelligenza artificiale?",
    answer:
      "Immagini di prodotto, campagne, ambientazioni, video cinematografici e contenuti per i social. L’intelligenza artificiale è lo strumento: idea, direzione creativa, stile e rifinitura restano guidati da noi e dall’identità del cliente.",
  },
  {
    question: "Lavorate solo con attività pugliesi?",
    answer:
      "La Puglia è casa nostra ed è da lì che siamo partiti, ma non è un confine: lavoriamo con chiunque, ovunque si trovi. Dal sito di quartiere al gestionale di un’azienda dall’altra parte d’Italia.",
  },
  {
    question: "Quanto tempo serve per un progetto?",
    answer:
      "Dipende dall’ampiezza. Un sito essenziale può nascere in poche settimane; un gestionale o una web app richiedono più analisi, sviluppo e prove sul campo. Definiamo tempi e tappe prima di iniziare.",
  },
  {
    question: "Partite da template già pronti?",
    answer:
      "No. Possiamo usare componenti collaudati per velocizzare il lavoro, ma direzione visiva, struttura e contenuti nascono sempre dal carattere dell’attività.",
  },
  {
    question: "Vi occupate anche di testi e strategia?",
    answer:
      "Sì. Non consegniamo soltanto pagine: mettiamo a fuoco il messaggio, il percorso dell’utente, gli aspetti legali essenziali e gli obiettivi di business.",
  },
];
