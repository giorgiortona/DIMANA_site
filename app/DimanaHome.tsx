"use client";

import Image from "next/image";
import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  ChartNoAxesCombined,
  Check,
  Code2,
  Menu,
  MousePointer2,
  Scale,
  Sparkles,
  X,
} from "lucide-react";
import {
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useEffect,
  useState,
} from "react";

const instagramUrl = "https://www.instagram.com/dimana.digitalcreations/";

const disciplines = [
  {
    number: "01",
    icon: Code2,
    title: "Ingegneria",
    text: "Tecnologia solida, veloce e costruita per durare.",
  },
  {
    number: "02",
    icon: Scale,
    title: "Strategia legale",
    text: "Scelte digitali chiare, responsabili e senza zone grigie.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Visione business",
    text: "Ogni soluzione deve avere un senso anche per i numeri.",
  },
];

const process = [
  ["01", "Ascoltiamo", "Partiamo dalla tua attività, non da un template."],
  ["02", "Disegniamo", "Mettiamo ordine a messaggi, funzioni e priorità."],
  ["03", "Costruiamo", "Sviluppiamo, animiamo e rifiniamo ogni dettaglio."],
  ["04", "Facciamo crescere", "Misuriamo, miglioriamo e restiamo presenti."],
];

const offers = [
  {
    label: "Per partire bene",
    title: "Essenziale",
    description:
      "Una presenza digitale nitida per raccontare chi sei e farti trovare.",
    items: ["Sito vetrina", "Design su misura", "Mobile first"],
  },
  {
    label: "Per fare un salto",
    title: "Crescita",
    description:
      "Un’esperienza più ricca, pensata per trasformare visite in occasioni.",
    items: ["Strategia e contenuti", "Animazioni premium", "SEO e analytics"],
    featured: true,
  },
  {
    label: "Per idee ambiziose",
    title: "Su misura",
    description:
      "Strumenti, automazioni e prodotti digitali costruiti intorno al tuo lavoro.",
    items: ["Web app", "Integrazioni", "Supporto evolutivo"],
  },
];

const faqs = [
  {
    question: "Lavorate solo con attività pugliesi?",
    answer:
      "La Puglia è casa nostra e il territorio da cui siamo partiti. Possiamo però collaborare con realtà di qualsiasi luogo, se condividiamo il modo di lavorare.",
  },
  {
    question: "Quanto tempo serve per un sito?",
    answer:
      "Dipende dall’ampiezza del progetto. Un sito essenziale può nascere in poche settimane; esperienze più articolate richiedono più ricerca, contenuti e sviluppo. Definiamo tempi e tappe prima di iniziare.",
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

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reducedMotion ? { opacity: 1 } : { opacity: 0, y: 36, filter: "blur(10px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MagneticLink({
  children,
  href,
  className = "",
  external = false,
}: {
  children: ReactNode;
  href: string;
  className?: string;
  external?: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.35 });

  const onMove = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.13);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.13);
  };

  return (
    <motion.a
      href={href}
      className={`magnetic-link ${className}`}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: springX, y: springY }}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </motion.a>
  );
}

function ProjectImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`project-image ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 800px) 100vw, 50vw"
        unoptimized
      />
      <div className="project-image-shade" />
    </div>
  );
}

export function DimanaHome() {
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorSpringX = useSpring(cursorX, { stiffness: 520, damping: 38 });
  const cursorSpringY = useSpring(cursorY, { stiffness: 520, damping: 38 });
  const { scrollY, scrollYProgress } = useScroll();
  const heroY = useTransform(scrollY, [0, 820], [0, 150]);
  const heroRotate = useTransform(scrollY, [0, 820], [0, 12]);
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });

  useEffect(() => {
    if (reducedMotion) {
      setIsLoading(false);
      return;
    }

    document.body.classList.add("loader-active");
    const finishTimer = window.setTimeout(() => setIsLoading(false), 1650);
    const unlockTimer = window.setTimeout(
      () => document.body.classList.remove("loader-active"),
      2350,
    );

    return () => {
      window.clearTimeout(finishTimer);
      window.clearTimeout(unlockTimer);
      document.body.classList.remove("loader-active");
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });
    let frame = 0;
    const animate = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX - 8);
      cursorY.set(event.clientY - 8);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [cursorX, cursorY, reducedMotion]);

  return (
    <main>
      <AnimatePresence>
        {isLoading && !reducedMotion && (
          <motion.div
            className="dimana-loader"
            role="status"
            aria-label="Caricamento DIMANA"
            initial={{ opacity: 1, clipPath: "circle(150% at 50% 50%)" }}
            exit={{
              opacity: 0,
              clipPath: "circle(0% at 50% 50%)",
              filter: "blur(14px)",
            }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="loader-grid" aria-hidden="true" />
            <div className="loader-stage">
              <motion.div
                className="loader-glow"
                aria-hidden="true"
                animate={{ scale: [0.8, 1.12, 0.9], opacity: [0.18, 0.42, 0.24] }}
                transition={{ duration: 1.65, ease: "easeInOut" }}
              />
              <motion.div
                className="loader-orbit loader-orbit-main"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.72, rotate: -35 }}
                animate={{ opacity: 1, scale: 1, rotate: 18 }}
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <span />
              </motion.div>
              <motion.div
                className="loader-orbit loader-orbit-secondary"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.62, rotate: 55 }}
                animate={{ opacity: 0.75, scale: 1, rotate: 5 }}
                transition={{ duration: 1.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className="loader-mark"
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="loader-logo-reveal"
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src="/dimana-logo.png"
                    alt="DIMANA Digital Creations"
                    width={1280}
                    height={1280}
                    priority
                    unoptimized
                  />
                </motion.div>
                <motion.span
                  className="loader-shine"
                  aria-hidden="true"
                  initial={{ x: "-170%" }}
                  animate={{ x: "210%" }}
                  transition={{ duration: 1.05, delay: 0.42, ease: [0.65, 0, 0.35, 1] }}
                />
              </motion.div>
              <motion.p
                className="loader-caption"
                initial={{ opacity: 0, y: 9 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.72 }}
              >
                Digital creations · Puglia
              </motion.p>
              <div className="loader-progress" aria-hidden="true">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.42, delay: 0.16, ease: [0.65, 0, 0.35, 1] }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!reducedMotion && (
        <motion.div
          className="cursor-dot"
          aria-hidden="true"
          style={{ x: cursorSpringX, y: cursorSpringY }}
        />
      )}

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <div className="ambient" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-glow ambient-glow-one" />
        <div className="ambient-glow ambient-glow-two" />
        <div className="noise" />
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            className="particle"
            key={index}
            style={
              {
                "--x": `${(index * 37) % 100}%`,
                "--y": `${(index * 61) % 100}%`,
                "--delay": `${(index % 7) * -1.1}s`,
                "--size": `${2 + (index % 4)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <header className="site-header">
        <a href="#top" className="brand" aria-label="DIMANA — torna all’inizio">
          <Image
            src="/dimana-logo.png"
            alt="DIMANA Digital Creations"
            width={1280}
            height={1280}
            priority
            unoptimized
          />
        </a>

        <nav className="desktop-nav" aria-label="Navigazione principale">
          <a href="#studio">Lo studio</a>
          <a href="#progetti">Progetti</a>
          <a href="#metodo">Metodo</a>
          <a href="#faq">FAQ</a>
        </nav>

        <MagneticLink href={instagramUrl} external className="nav-cta">
          Parliamone <ArrowUpRight size={16} aria-hidden="true" />
        </MagneticLink>

        <button
          className="menu-button"
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <motion.div
          className="mobile-nav"
          initial={false}
          animate={menuOpen ? "open" : "closed"}
          variants={{
            open: { opacity: 1, y: 0, pointerEvents: "auto" },
            closed: { opacity: 0, y: -18, pointerEvents: "none" },
          }}
        >
          {["studio", "progetti", "metodo", "faq"].map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>
              {item === "studio" ? "Lo studio" : item[0].toUpperCase() + item.slice(1)}
            </a>
          ))}
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Digital creations · Puglia
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 44, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.16, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Idee locali.
            <span>Impatto digitale.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Siamo <strong>DIMANA</strong>: un ingegnere informatico, un giurista e un
            economista. Tre prospettive, una sola energia per trasformare le attività
            pugliesi in esperienze digitali belle, utili e memorabili.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.48, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticLink href={instagramUrl} external className="button button-primary">
              Raccontaci la tua idea <ArrowUpRight size={18} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href="#progetti" className="button button-secondary">
              Scopri i progetti <ArrowDown size={18} aria-hidden="true" />
            </MagneticLink>
          </motion.div>
        </div>

        <motion.div className="hero-visual" style={{ y: heroY, rotate: heroRotate }}>
          <div className="hero-blob" />
          <div className="hero-orbit hero-orbit-one">
            <span />
          </div>
          <div className="hero-orbit hero-orbit-two">
            <span />
          </div>
          <motion.div
            className="hero-core"
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, -14, 0],
                    rotate: [0, 2, -1, 0],
                    borderRadius: ["42% 58% 56% 44%", "54% 46% 42% 58%", "42% 58% 56% 44%"],
                  }
            }
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="core-star">✦</span>
            <span className="core-name">DIMANA</span>
            <span className="core-caption">Digital creations</span>
          </motion.div>
          {disciplines.map((discipline, index) => (
            <motion.div
              className={`floating-discipline discipline-${index + 1}`}
              key={discipline.title}
              animate={reducedMotion ? undefined : { y: [0, index % 2 ? 10 : -10, 0] }}
              transition={{
                duration: 5 + index,
                repeat: Infinity,
                delay: index * 0.35,
                ease: "easeInOut",
              }}
            >
              <discipline.icon size={17} aria-hidden="true" />
              {discipline.title}
            </motion.div>
          ))}
          <div className="hero-spark hero-spark-one">✦</div>
          <div className="hero-spark hero-spark-two">✦</div>
        </motion.div>

        <motion.a
          className="scroll-cue"
          href="#studio"
          aria-label="Scorri verso lo studio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <MousePointer2 size={15} />
          Scorri per esplorare
        </motion.a>
      </section>

      <section className="studio-section" id="studio">
        <div className="shell">
          <Reveal className="section-heading">
            <span className="section-index">01 / LO STUDIO</span>
            <h2>Competenze diverse.<br />Una direzione comune.</h2>
            <p>
              Il nostro vantaggio è guardare lo stesso progetto da tre lati, prima che
              diventi codice.
            </p>
          </Reveal>

          <div className="discipline-list">
            {disciplines.map((discipline, index) => (
              <Reveal key={discipline.title} delay={index * 0.08}>
                <motion.article className="discipline-row" whileHover="hover">
                  <span className="discipline-number">{discipline.number}</span>
                  <span className="discipline-icon">
                    <discipline.icon aria-hidden="true" />
                  </span>
                  <h3>{discipline.title}</h3>
                  <p>{discipline.text}</p>
                  <motion.span
                    className="discipline-arrow"
                    variants={{ hover: { x: 7, rotate: -12 } }}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </motion.span>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section shell" id="progetti">
        <Reveal className="section-heading section-heading-row">
          <div>
            <span className="section-index">02 / SELECTED WORK</span>
            <h2>Un assaggio di ciò<br />che creiamo.</h2>
          </div>
          <p>
            Cinque identità diverse. Un unico principio: il sito deve assomigliare
            all’attività, non a tutti gli altri.
          </p>
        </Reveal>

        <div className="project-grid">
          <Reveal className="project-card project-pizza" delay={0.02}>
            <motion.a
              href="https://pizzaecolecce.it/"
              target="_blank"
              rel="noreferrer"
              className="project-link"
              whileHover="hover"
              aria-label="Visita il sito Pizza & Co"
            >
              <div className="pizza-preview" aria-hidden="true">
                <div className="pizza-preview-top">
                  <span>Pizza &amp; Co</span>
                  <span className="pizza-preview-menu">Menù · Storia · Dove siamo</span>
                </div>
                <div className="pizza-preview-copy">
                  <small>Pizzeria artigianale · Lecce</small>
                  <strong>Il Sud,<br />appena sfornato.</strong>
                  <span>Tradizione salentina, raccontata con carattere.</span>
                </div>
                <div className="pizza-sun" />
                <div className="pizza-plate">P&amp;C</div>
              </div>
              <div className="project-meta project-meta-dark">
                <div>
                  <span className="project-status status-live">Online ora</span>
                  <h3>Pizza &amp; Co</h3>
                  <p>Web design · Development · Multilingua</p>
                </div>
                <motion.span className="project-open" variants={{ hover: { x: 5, y: -5 } }}>
                  <ArrowUpRight />
                </motion.span>
              </div>
            </motion.a>
          </Reveal>

          <Reveal className="project-card project-bagno" delay={0.08}>
            <motion.article className="project-link" whileHover="hover">
              <ProjectImage
                src="/projects/bagno-maria.webp"
                alt="Anteprima del progetto Bagno Maria"
              />
              <div className="project-meta project-meta-overlay">
                <div>
                  <span className="project-status">Presto online</span>
                  <h3>Bagno Maria</h3>
                  <p>Experience design · Motion</p>
                </div>
                <Sparkles aria-hidden="true" />
              </div>
            </motion.article>
          </Reveal>

          <Reveal className="project-card project-vico" delay={0.03}>
            <motion.article className="project-link" whileHover="hover">
              <ProjectImage src="/projects/vico-106.png" alt="Anteprima del progetto Vico 106" />
              <div className="project-meta project-meta-overlay">
                <div>
                  <span className="project-status">Presto online</span>
                  <h3>Vico 106</h3>
                  <p>Brand site · Food experience</p>
                </div>
              </div>
            </motion.article>
          </Reveal>

          <Reveal className="project-card project-imballaggi" delay={0.09}>
            <motion.article className="project-link" whileHover="hover">
              <ProjectImage
                src="/projects/imballaggi-2g.png"
                alt="Anteprima del progetto Imballaggi 2G"
                className="project-image-contain"
              />
              <div className="project-meta">
                <div>
                  <span className="project-status status-blue">Presto online</span>
                  <h3>Imballaggi 2G</h3>
                  <p>Catalogo · Lead generation</p>
                </div>
              </div>
            </motion.article>
          </Reveal>

          <Reveal className="project-card project-mandolfo" delay={0.14}>
            <motion.article className="project-link" whileHover="hover">
              <ProjectImage src="/projects/mandolfo.jpg" alt="Anteprima del progetto Mandolfo" />
              <div className="project-meta project-meta-overlay">
                <div>
                  <span className="project-status">Presto online</span>
                  <h3>Mandolfo</h3>
                  <p>Catalogo digitale · Performance</p>
                </div>
              </div>
            </motion.article>
          </Reveal>
        </div>
      </section>

      <section className="process-section" id="metodo">
        <div className="process-orb" aria-hidden="true" />
        <div className="shell process-layout">
          <Reveal className="process-intro">
            <span className="section-index">03 / COME FUNZIONA</span>
            <h2>Dal primo caffè<br />al primo click.</h2>
            <p>
              Un processo chiaro, condiviso e senza sorprese. Tu conosci la tua
              attività; noi sappiamo come farla vivere online.
            </p>
            <MagneticLink href={instagramUrl} external className="text-link">
              Iniziamo a parlarne <ArrowUpRight size={18} />
            </MagneticLink>
          </Reveal>
          <div className="process-list">
            {process.map(([number, title, text], index) => (
              <Reveal key={number} delay={index * 0.08}>
                <article className="process-step">
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="manifesto-section shell">
        <Reveal className="manifesto-label">
          <span className="section-index">04 / IL NOSTRO STANDARD</span>
        </Reveal>
        <div className="manifesto-lines">
          {["Bello da ricordare.", "Facile da usare.", "Pronto a crescere."].map(
            (line, index) => (
              <Reveal key={line} delay={index * 0.08}>
                <motion.div className="manifesto-line" whileHover={{ x: 14 }}>
                  <span>0{index + 1}</span>
                  <h2>{line}</h2>
                  <span className="manifesto-dot" />
                </motion.div>
              </Reveal>
            ),
          )}
        </div>
      </section>

      <section className="offers-section">
        <div className="shell">
          <Reveal className="section-heading section-heading-row">
            <div>
              <span className="section-index">05 / DA DOVE PARTIRE</span>
              <h2>La scala giusta<br />per la tua idea.</h2>
            </div>
            <p>
              Nessun listino copia-incolla. Scegliamo insieme il perimetro e lo
              traduciamo in una proposta chiara.
            </p>
          </Reveal>

          <div className="offer-grid">
            {offers.map((offer, index) => (
              <Reveal key={offer.title} delay={index * 0.08}>
                <motion.article
                  className={`offer ${offer.featured ? "offer-featured" : ""}`}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="offer-label">{offer.label}</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                  <ul>
                    {offer.items.map((item) => (
                      <li key={item}>
                        <Check size={16} aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                  <a href={instagramUrl} target="_blank" rel="noreferrer">
                    Parliamone <ArrowUpRight size={17} />
                  </a>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section shell" id="faq">
        <Reveal className="faq-intro">
          <span className="section-index">06 / FAQ</span>
          <h2>Domande semplici.<br />Risposte chiare.</h2>
        </Reveal>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.05}>
              <details>
                <summary>
                  <span>{faq.question}</span>
                  <span className="faq-plus" aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="final-cta shell">
        <Reveal className="final-cta-inner">
          <div className="cta-orbit" aria-hidden="true" />
          <span className="section-index">UN’IDEA IN TESTA?</span>
          <h2>Facciamola<br /><em>muovere.</em></h2>
          <p>
            Raccontaci la tua attività, il problema da risolvere o il progetto che
            rimandi da troppo tempo.
          </p>
          <MagneticLink href={instagramUrl} external className="button button-primary">
            Scrivici su Instagram <Camera size={18} />
          </MagneticLink>
        </Reveal>
      </section>

      <footer className="site-footer shell">
        <a href="#top" className="footer-brand" aria-label="DIMANA — torna all’inizio">
          <Image
            src="/dimana-logo.png"
            alt="DIMANA"
            width={1280}
            height={1280}
            unoptimized
          />
        </a>
        <p>Tre competenze. Radici pugliesi. Una direzione digitale.</p>
        <div className="footer-links">
          <a href="#progetti">Progetti</a>
          <a href="#metodo">Metodo</a>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} DIMANA</span>
      </footer>
    </main>
  );
}
