"use client";

import Image from "next/image";
import Link from "next/link";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { DURATION, EASE, EASE_CSS, EASE_WIPE } from "./motion-config";

gsap.registerPlugin(ScrollTrigger);
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  ChartNoAxesCombined,
  Check,
  Clapperboard,
  Code2,
  Play,
  Scale,
  Sparkles,
} from "lucide-react";
import {
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { AuroraBackground } from "./AuroraBackground";
import { CookiePreferencesButton } from "./CookieBanner";
import { MobileMenu } from "./MobileMenu";

const instagramUrl = "https://www.instagram.com/dimana.digitalcreations/";

/**
 * Sezione "Selected work" nascosta temporaneamente. Rimettendo `true` tornano
 * anche la voce di menu, il bottone dell'hero e la numerazione 02 / 03 / 04…
 * delle sezioni successive, che qui scala di uno.
 */
const SHOW_PROJECTS = false;

/** Numero delle sezioni dopo "Selected work": scala di uno quando è nascosta. */
const sectionIndex = (n: number) => String(SHOW_PROJECTS ? n : n - 1).padStart(2, "0");

const mobileMenuItems = [
  { href: "#studio", label: "Lo studio" },
  ...(SHOW_PROJECTS ? [{ href: "#progetti", label: "Progetti" }] : []),
  { href: "#creazioni-ai", label: "Creazioni AI" },
  { href: "#metodo", label: "Metodo" },
  { href: "#faq", label: "FAQ" },
];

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
    label: "Farsi trovare",
    title: "Siti web",
    description:
      "La vetrina che racconta chi sei: veloce, curata, aggiornabile senza chiamare noi.",
    items: ["Siti vetrina ed e-commerce", "Design e contenuti su misura", "SEO e analytics"],
  },
  {
    label: "Lavorare meglio",
    title: "Gestionali e database",
    description:
      "Il software che manda avanti l’attività: ordini, clienti, magazzino e documenti in un posto solo.",
    items: ["Gestionali su misura", "Database e migrazioni", "Automazioni e report"],
    featured: true,
  },
  {
    label: "Andare oltre",
    title: "Soluzioni informatiche",
    description:
      "Web app, portali e integrazioni costruiti intorno al modo in cui lavori davvero.",
    items: ["Web app e portali interni", "Integrazioni e API", "Supporto evolutivo"],
  },
];

const aiFormats = [
  {
    icon: Camera,
    eyebrow: "AI IMAGERY",
    title: "Oltre la fotografia.",
    text: "Creiamo immagini dall’estetica editoriale e cinematografica, costruite intorno al tuo brand. Prodotti, campagne, ambientazioni e concept prendono forma senza i limiti di uno shooting tradizionale.",
    format: "IMAGERY",
  },
  {
    icon: Clapperboard,
    eyebrow: "AI MOTION",
    title: "Video senza confini.",
    text: "Trasformiamo un’idea in video cinematografici e immersivi, dando vita a scene, mondi e atmosfere che non sarebbe possibile girare. Ogni sequenza nasce da una direzione creativa precisa.",
    format: "MOTION",
  },
  {
    icon: Sparkles,
    eyebrow: "CREATIVE DIRECTION",
    title: "L’AI non basta.",
    text: "La tecnologia può generare qualsiasi cosa. La differenza sta nel sapere cosa creare. Dall’idea alla direzione visiva, costruiamo concept coerenti, distintivi e riconoscibili per dare al tuo brand una nuova dimensione.",
    format: "DIRECTION",
  },
];

const aiPrinciples = [
  ["IMAGINE.", "Pensiamo oltre ciò che esiste."],
  ["CREATE.", "Trasformiamo l’idea in immagine."],
  ["DIRECT.", "Diamo alla tecnologia una visione."],
];

const faqs = [
  {
    question: "Fate solo siti web?",
    answer:
      "No. Il sito è spesso il punto di partenza, ma costruiamo anche gestionali su misura, database, web app, integrazioni e automazioni: tutto ciò che serve a far funzionare meglio il lavoro di ogni giorno, non solo la vetrina.",
  },
  {
    question: "Lavorate solo con attività pugliesi?",
    answer:
      "La Puglia è casa nostra ed è da lì che siamo partiti, ma non è un confine: lavoriamo con chiunque, ovunque si trovi. Siamo aperti a ogni sfida, dal sito di quartiere al gestionale di un'azienda dall'altra parte d'Italia.",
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
  {
    question: "Che tipo di contenuti realizzate con l’intelligenza artificiale?",
    answer:
      "Creiamo immagini di prodotto, campagne, ambientazioni, concept visivi e video cinematografici. L’intelligenza artificiale è lo strumento: idea, direzione creativa, stile e rifinitura restano guidati da noi e dall’identità del cliente.",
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
      transition={{ duration: DURATION.slow * 0.8, delay, ease: EASE_CSS }}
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

// Segnaposto: verranno sostituiti dalle foto vere dei progetti.
const showcaseRows = [
  [1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12],
].map((row) => row.map((n) => `/showcase/placeholder-${String(n).padStart(2, "0")}.jpg`));

/**
 * Nastro di immagini che scorre in continuo. L'animazione è pura CSS su
 * transform: non dipende dallo scroll né dal cursore, e non si ferma mai.
 * Il contenuto è duplicato e il ciclo trasla di metà nastro, così la ripresa
 * è invisibile.
 */
function Marquee({
  images,
  reverse = false,
  duration,
  still = false,
}: {
  images: string[];
  reverse?: boolean;
  duration: number;
  still?: boolean;
}) {
  return (
    <div className="marquee" aria-hidden="true">
      <div
        className={`marquee-track${reverse ? " marquee-reverse" : ""}${
          still ? " marquee-still" : ""
        }`}
        style={still ? undefined : { animationDuration: `${duration}s` }}
      >
        {[...images, ...images].map((src, index) => (
          <div className="marquee-item" key={`${src}-${index}`}>
            <Image src={src} alt="" width={900} height={675} unoptimized />
          </div>
        ))}
      </div>
    </div>
  );
}

const heroIntro = (delay: number) => ({
  hidden: { opacity: 0, y: 36, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay, duration: DURATION.slow, ease: EASE_CSS },
  },
});

export function DimanaHome() {
  const [isLoading, setIsLoading] = useState(true);
  const [onDark, setOnDark] = useState(true);
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorSpringX = useSpring(cursorX, { stiffness: 520, damping: 38 });
  const cursorSpringY = useSpring(cursorY, { stiffness: 520, damping: 38 });
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });

  // Con reduced motion il loader non viene mai montato, quindi l'hero non
  // deve restare in attesa della sua uscita.
  const loaderVisible = isLoading && !reducedMotion;

  useEffect(() => {
    const onBeforeUnload = () => {
      try {
        sessionStorage.removeItem("dimana_loader_played");
      } catch {}
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let hasPlayed = false;
    try {
      hasPlayed = !!sessionStorage.getItem("dimana_loader_played");
    } catch {}

    if (hasPlayed) {
      const loader = document.querySelector(".dimana-loader") as HTMLElement;
      if (loader) loader.style.display = "none";
      const hideLoader = window.requestAnimationFrame(() => setIsLoading(false));
      return () => window.cancelAnimationFrame(hideLoader);
    }

    document.body.classList.add("loader-active");
    // Durata fissa: il loader dà il tono, non misura il caricamento reale.
    const finish = window.setTimeout(() => {
      setIsLoading(false);
      try {
        sessionStorage.setItem("dimana_loader_played", "true");
      } catch {}
    }, 2920);

    return () => {
      window.clearTimeout(finish);
      document.body.classList.remove("loader-active");
    };
  }, [reducedMotion]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-dark]"));
    if (!targets.length) return;

    let observer: IntersectionObserver | null = null;
    const under = new Set<Element>();

    // L'header non ha fondo: guarda cosa gli passa sotto e cambia livrea.
    // La "radice" è una striscia alta quanto l'header, in cima allo schermo.
    const watch = () => {
      observer?.disconnect();
      under.clear();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) under.add(entry.target);
            else under.delete(entry.target);
          });
          setOnDark(under.size > 0);
        },
        {
          rootMargin: `0px 0px ${-Math.max(0, window.innerHeight - 56)}px 0px`,
          threshold: 0,
        },
      );
      targets.forEach((target) => observer?.observe(target));
    };

    watch();
    window.addEventListener("resize", watch);
    return () => {
      window.removeEventListener("resize", watch);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    // Su touch lo scroll nativo è più stabile e consuma meno batteria. Lenis
    // resta sul desktop, dove rifinisce rotella e trackpad.
    if (window.matchMedia("(pointer: coarse)").matches) {
      const onNativeAnchorClick = (event: Event) => {
        const anchor = (event.target as Element | null)?.closest?.(
          'a[href^="#"]',
        ) as HTMLAnchorElement | null;
        if (!anchor) return;
        const target = document.querySelector(anchor.getAttribute("href") ?? "");
        if (!target) return;
        event.preventDefault();
        const headerOffset = window.innerWidth <= 680 ? 78 : 96;
        const top =
          target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      };
      document.addEventListener("click", onNativeAnchorClick);
      return () => document.removeEventListener("click", onNativeAnchorClick);
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: Event) => {
      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const target = document.querySelector(anchor.getAttribute("href") ?? "");
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -100 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 981px)", () => {
        // Manifesto: sezione pinnata, righe legate allo scroll (scrub).
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".manifesto-section",
              start: "top top",
              end: "+=1600",
              pin: true,
              scrub: 1,
            },
          })
          .from(".manifesto-line", {
            yPercent: 140,
            opacity: 0,
            stagger: 0.35,
            ease: "none",
          })
          .to({}, { duration: 0.4 });
      });

      mm.add("(max-width: 980px)", () => {
        // Su mobile niente pin: reveal a cascata, più leggero.
        gsap.from(".manifesto-line", {
          y: 60,
          opacity: 0,
          stagger: 0.12,
          duration: DURATION.slow,
          ease: EASE,
          scrollTrigger: { trigger: ".manifesto-lines", start: "top 82%" },
        });
      });

      // Linea del metodo che si disegna seguendo lo scroll.
      gsap.fromTo(
        ".process-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 78%",
            end: "bottom 42%",
            scrub: true,
          },
        },
      );

      // CTA finale: entra in scena con uno zoom scrubbato.
      gsap.fromTo(
        ".final-cta-inner",
        { scale: 0.92, opacity: 0.4, y: 60 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".final-cta",
            start: "top 92%",
            end: "top 38%",
            scrub: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const onPointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX - 8);
      cursorY.set(event.clientY - 8);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [cursorX, cursorY, reducedMotion]);

  return (
    <main>
      <AnimatePresence
        onExitComplete={() => {
          document.body.classList.remove("loader-active");
          ScrollTrigger.refresh();
        }}
      >
        {loaderVisible && (
          <motion.div
            className="dimana-loader"
            role="status"
            aria-label="Caricamento DIMANA"
            initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.025, filter: "blur(16px)" }}
            transition={{ duration: 0.78, ease: EASE_WIPE }}
          >
            <div className="loader-grid" aria-hidden="true" />
            <div className="loader-stage">
              <motion.div
                className="loader-glow"
                aria-hidden="true"
                animate={{ scale: [0.82, 1.08, 0.96], opacity: [0.12, 0.32, 0.18] }}
                transition={{ duration: 2.35, ease: "easeInOut" }}
              />
              <div className="loader-mark" aria-hidden="true">
                <motion.div
                  className="loader-star-orbit loader-star-orbit-a"
                  initial={{ opacity: 0, scale: 0.72, rotate: -34 }}
                  animate={{ opacity: [0, 0.7, 0], scale: [0.72, 1, 1.08], rotate: 24 }}
                  transition={{ duration: 1.72, ease: EASE_CSS }}
                >
                  <span />
                </motion.div>
                <motion.div
                  className="loader-star-orbit loader-star-orbit-b"
                  initial={{ opacity: 0, scale: 0.66, rotate: 52 }}
                  animate={{ opacity: [0, 0.42, 0], scale: [0.66, 1, 1.12], rotate: -12 }}
                  transition={{ duration: 1.86, delay: 0.05, ease: EASE_CSS }}
                />
                <motion.div
                  className="loader-star-stage"
                  initial={{ opacity: 1 }}
                  animate={{
                    opacity: [1, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.28,
                    times: [0, 0.72, 0.84, 1],
                    ease: EASE_CSS,
                  }}
                >
                  <div className="loader-star-ink">
                    <svg viewBox="0 0 512 512" role="presentation">
                      <motion.path
                        d="M 297 32 C 291 116 294 224 304 323 C 247 307 178 313 113 303 C 176 334 244 339 304 323 C 240 365 160 426 73 478 C 166 432 247 391 304 323 C 347 306 390 285 445 272 C 399 317 368 348 362 369 C 374 407 390 447 405 482 C 366 441 330 400 304 323"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.58, delay: 0.08, ease: EASE_CSS }}
                      />
                    </svg>
                  </div>
                  <motion.div
                    className="loader-star-complete"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.22, delay: 1.54, ease: "easeOut" }}
                  >
                    <Image
                      src="/dimana-icon.png"
                      alt=""
                      width={512}
                      height={512}
                      priority
                      unoptimized
                    />
                  </motion.div>
                  <motion.span
                    className="loader-star-glint"
                    initial={{ opacity: 0, x: -6, y: 8, scale: 0.25 }}
                    animate={{
                      opacity: [0, 1, 0],
                      x: [-6, 22, 34],
                      y: [8, -22, -36],
                      scale: [0.25, 1, 0.5],
                    }}
                    transition={{ duration: 0.72, delay: 1.52, ease: "easeOut" }}
                  />
                </motion.div>
                <motion.div
                  className="loader-lockup"
                  initial={{ opacity: 0, y: 16, scale: 0.96, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.88, delay: 1.72, ease: EASE_CSS }}
                >
                  <Image
                    src="/dimana-logo-mark.png"
                    alt=""
                    width={1052}
                    height={540}
                    priority
                    unoptimized
                  />
                </motion.div>
              </div>
              <motion.p
                className="loader-caption"
                initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.62, delay: 2.12, ease: EASE_CSS }}
              >
                Siti web · Gestionali · Soluzioni su misura
              </motion.p>
              <div className="loader-progress" aria-hidden="true">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2.65, ease: [0.4, 0, 0.2, 1] }}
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

      <header className={`site-header ${onDark ? "site-header-dark" : ""}`}>
        <a href="#top" className="brand" aria-label="DIMANA — torna all’inizio">
          <Image
            src="/dimana-logo-mark.png"
            alt="DIMANA Digital Creations"
            width={1052}
            height={540}
            priority
            unoptimized
          />
        </a>

        <nav className="desktop-nav" aria-label="Navigazione principale">
          <a href="#studio">Lo studio</a>
          {SHOW_PROJECTS && <a href="#progetti">Progetti</a>}
          <a href="#creazioni-ai">Creazioni AI</a>
          <a href="#metodo">Metodo</a>
          <a href="#faq">FAQ</a>
        </nav>

        <MagneticLink href={instagramUrl} external className="nav-cta">
          Parliamone <ArrowUpRight size={16} aria-hidden="true" />
        </MagneticLink>

        <MobileMenu items={mobileMenuItems} instagramUrl={instagramUrl} />
      </header>

      <section className="hero" id="top" ref={heroRef} data-dark>
        <AuroraBackground progress={heroProgress} reducedMotion={!!reducedMotion} />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-fade" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy shell">
            <motion.div
              className="eyebrow"
              variants={heroIntro(0.35)}
              initial={reducedMotion ? false : "hidden"}
              animate={loaderVisible ? "hidden" : "visible"}
            >
              Siti web · Gestionali · Soluzioni su misura
            </motion.div>
            <motion.h1
              variants={heroIntro(0.45)}
              initial={reducedMotion ? false : "hidden"}
              animate={loaderVisible ? "hidden" : "visible"}
            >
              Idee ambiziose.
              <span>Impatto digitale.</span>
            </motion.h1>
            <motion.p
              variants={heroIntro(0.62)}
              initial={reducedMotion ? false : "hidden"}
              animate={loaderVisible ? "hidden" : "visible"}
            >
              Siti web, gestionali, database e soluzioni informatiche su misura.
              Uniamo competenze diverse per curare ogni aspetto del progetto,
              dall’idea alla crescita.
            </motion.p>
            <motion.div
              className="hero-actions"
              variants={heroIntro(0.76)}
              initial={reducedMotion ? false : "hidden"}
              animate={loaderVisible ? "hidden" : "visible"}
            >
              <MagneticLink href={instagramUrl} external className="button button-primary">
                Raccontaci la tua idea <ArrowUpRight size={18} aria-hidden="true" />
              </MagneticLink>
              <MagneticLink
                href={SHOW_PROJECTS ? "#progetti" : "#studio"}
                className="button button-secondary"
              >
                {SHOW_PROJECTS ? "Scopri i progetti" : "Scopri lo studio"}{" "}
                <ArrowDown size={18} aria-hidden="true" />
              </MagneticLink>
            </motion.div>
          </div>

          <motion.div
            className="hero-showcase"
            initial={reducedMotion ? false : { opacity: 0, y: 60 }}
            animate={{
              opacity: loaderVisible ? 0 : 1,
              y: loaderVisible ? 60 : 0,
            }}
            transition={{ delay: 0.9, duration: DURATION.slow, ease: EASE_CSS }}
          >
            {showcaseRows.map((row, index) => (
              <Marquee
                key={index}
                images={row}
                reverse={index === 1}
                duration={index === 0 ? 62 : 78}
                still={!!reducedMotion}
              />
            ))}
          </motion.div>
        </div>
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

      {SHOW_PROJECTS && (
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
              <ProjectImage
                src="/projects/mandolfo.jpg"
                alt="Anteprima del progetto Officine Mandolfo"
              />
              <div className="project-meta project-meta-overlay">
                <div>
                  <span className="project-status">Presto online</span>
                  <h3>Officine Mandolfo</h3>
                  <p>Catalogo digitale · Performance</p>
                </div>
              </div>
            </motion.article>
          </Reveal>
        </div>
      </section>
      )}

      <section className="process-section" id="metodo" data-dark>
        <div className="process-orb" aria-hidden="true" />
        <div className="shell process-layout">
          <Reveal className="process-intro">
            <span className="section-index">{sectionIndex(3)} / COME FUNZIONA</span>
            <h2>Dal primo caffè<br />al primo click.</h2>
            <p>
              Un processo chiaro, condiviso e senza sorprese. Tu conosci la tua
              attività; noi sappiamo come portarla online e farla funzionare meglio
              ogni giorno.
            </p>
            <MagneticLink href={instagramUrl} external className="text-link">
              Iniziamo a parlarne <ArrowUpRight size={18} />
            </MagneticLink>
          </Reveal>
          <div className="process-list">
            <span className="process-line" aria-hidden="true" />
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
          <span className="section-index">{sectionIndex(4)} / IL NOSTRO STANDARD</span>
        </Reveal>
        <div className="manifesto-lines">
          {["Bello da ricordare.", "Facile da usare.", "Pronto a crescere."].map(
            (line, index) => (
              <div className="manifesto-line" key={line}>
                <span>0{index + 1}</span>
                <h2>{line}</h2>
                <span className="manifesto-dot" />
              </div>
            ),
          )}
        </div>
      </section>

      <section className="offers-section">
        <div className="shell">
          <Reveal className="section-heading section-heading-row">
            <div>
              <span className="section-index">{sectionIndex(5)} / COSA FACCIAMO</span>
              <h2>Non solo siti.<br />Software che lavora.</h2>
            </div>
            <p>
              Dalla vetrina online al gestionale interno, fino ai database e alle
              integrazioni. Nessun listino copia-incolla: scegliamo insieme il
              perimetro e lo traduciamo in una proposta chiara.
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

      <section className="ai-section" id="creazioni-ai" data-dark>
        <div className="ai-grid" aria-hidden="true" />
        <div className="ai-orb ai-orb-one" aria-hidden="true" />
        <div className="ai-orb ai-orb-two" aria-hidden="true" />

        <div className="shell ai-layout">
          <div className="ai-copy">
            <Reveal>
              <span className="section-index">
                {sectionIndex(6)} / AI CREATION
              </span>
              <h2>
                Immagini che<br />
                <em>non esistono.</em>
              </h2>
              <div className="ai-intro">
                <p>
                  Creiamo immagini e video attraverso l’intelligenza artificiale,
                  trasformando idee e concept in scenari visivi unici.
                </p>
                <p>
                  Dalla fotografia di prodotto alle campagne più visionarie,
                  sviluppiamo contenuti esteticamente ricercati, realistici e
                  impossibili da ottenere con una produzione tradizionale.
                </p>
              </div>
              <p className="ai-vision">
                L’AI è la tecnologia.<br />
                <strong>La visione è nostra.</strong>
              </p>
              <MagneticLink href={instagramUrl} external className="ai-cta">
                Scopri le creazioni <ArrowUpRight size={17} />
              </MagneticLink>
            </Reveal>
          </div>

          <Reveal className="ai-stage">
            <div className="ai-stage-ring ai-stage-ring-one" aria-hidden="true" />
            <div className="ai-stage-ring ai-stage-ring-two" aria-hidden="true" />

            <motion.div
              className="ai-phone"
              aria-hidden="true"
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -12, 0], rotate: [-5, -3.8, -5] }
              }
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="ai-phone-screen">
                <div className="ai-phone-topline">
                  <span>DIMANA / AI CREATION</span>
                  <span>01—03</span>
                </div>
                <div className="ai-phone-copy">
                  <small>BEYOND THE REAL</small>
                  <strong>
                    Immagina.<br />Poi rendilo reale.
                  </strong>
                </div>
                <span className="ai-play">
                  <Play size={18} fill="currentColor" />
                </span>
                <div className="ai-phone-caption">
                  <span>Imagine</span>
                  <span>Create</span>
                  <span>Direct</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="ai-float-card ai-float-post"
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 10, 0], rotate: [7, 5, 7] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span>AI IMAGERY</span>
              <strong>Oltre il reale.</strong>
              <i>01 / 03</i>
            </motion.div>

            <motion.div
              className="ai-float-card ai-float-short"
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, -9, 0], rotate: [-8, -6, -8] }}
              transition={{ duration: 5.9, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="ai-mini-play">
                <Play size={13} fill="currentColor" />
              </span>
              <div>
                <small>AI MOTION</small>
                <strong>Video senza confini.</strong>
              </div>
            </motion.div>
          </Reveal>
        </div>

        <div className="shell ai-services-list">
          {aiFormats.map((format, index) => (
            <Reveal key={format.title} delay={index * 0.07}>
              <motion.article
                className="ai-format"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.45, ease: EASE_CSS }}
              >
                <div className="ai-format-topline">
                  <span className="ai-format-icon">
                    <format.icon size={19} aria-hidden="true" />
                  </span>
                  <span className="ai-format-tag">{format.format}</span>
                </div>
                <span className="ai-format-eyebrow">{format.eyebrow}</span>
                <h3>{format.title}</h3>
                <p>{format.text}</p>
                <a href={instagramUrl} target="_blank" rel="noreferrer">
                  Explore <ArrowUpRight size={15} />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="shell ai-principles">
          <span className="ai-principles-label">DIMANA / AI CREATION</span>
          <div className="ai-principles-grid">
            {aiPrinciples.map(([title, text]) => (
              <div className="ai-principle" key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="faq-section shell" id="faq">
        <Reveal className="faq-intro">
          <span className="section-index">{sectionIndex(7)} / FAQ</span>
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
        <div className="final-cta-inner">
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
        </div>
      </section>

      <footer className="site-footer shell">
        <a href="#top" className="footer-brand" aria-label="DIMANA — torna all’inizio">
          <Image
            src="/dimana-logo-mark.png"
            alt="DIMANA"
            width={1052}
            height={540}
            unoptimized
          />
        </a>
        <p>Tre competenze. Radici pugliesi, progetti ovunque.</p>
        <div className="footer-links">
          {SHOW_PROJECTS && <a href="#progetti">Progetti</a>}
          <a href="#creazioni-ai">Creazioni AI</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/cookie-policy">Cookie</Link>
          <CookiePreferencesButton />
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} DIMANA</span>
      </footer>
    </main>
  );
}
