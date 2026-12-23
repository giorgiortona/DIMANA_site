"use client";

import { useEffect, useRef, useState } from "react";
import { instagramUrl, navItems, type Tone } from "./content";

/** Altezza, in pixel dall'alto, a cui l'header guarda cosa gli passa sotto. */
const PROBE = 44;

export function SiteHeader() {
  const [tone, setTone] = useState<Tone>("paper");
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  // Sulle scene l'header non ha fondo e prende il colore giusto; sulle sezioni
  // di testo che scorrono ne riceve uno, per non accavallarsi alle parole.
  useEffect(() => {
    let frame = 0;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const read = () => {
      frame = 0;
      const under = sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= PROBE && bottom > PROBE;
      });
      if (!under) return;
      setTone(under.dataset.tone as Tone);
      // La scena AI finisce con del testo: quando si sgancia, scorre anche lui.
      const leaving = under.id === "pubblicita" && under.getBoundingClientRect().bottom < window.innerHeight;
      setSolid(leaving || under.classList.contains("calm"));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    // La prima scena cambia tono mentre resta agganciata.
    const observer = new MutationObserver(schedule);
    sections.forEach((section) =>
      observer.observe(section, { attributes: true, attributeFilter: ["data-tone"] }),
    );
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const show = () => {
    menuRef.current?.showModal();
    setOpen(true);
  };

  return (
    <header className="site-header" data-surface-text={tone} data-solid={solid}>
      <a href="#top" className="brand-mark" aria-label="DIMANA, torna all’inizio" />
      <nav className="desktop-nav" aria-label="Navigazione principale">
        {navItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href={instagramUrl} target="_blank" rel="noreferrer">
        Scrivici
      </a>
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="menu"
        onClick={show}
      >
        Menu
      </button>

      {/* <dialog> modale: fuoco intrappolato, Esc e ritorno del fuoco li gestisce il browser. */}
      <dialog className="menu" id="menu" ref={menuRef} aria-label="Menu" onClose={() => setOpen(false)}>
        <button className="menu-close" type="button" onClick={() => menuRef.current?.close()}>
          Chiudi
        </button>
        <nav aria-label="Navigazione mobile">
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={() => menuRef.current?.close()}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button button-light" href={instagramUrl} target="_blank" rel="noreferrer">
          Raccontaci la tua idea
        </a>
      </dialog>
    </header>
  );
}
