"use client";

import { useEffect, useRef } from "react";
import { instagramUrl } from "./content";
import { clamp01, prefersReducedMotion, runWhileVisible } from "./stage";
import { STAR_HEIGHT, STAR_PATH, STAR_WIDTH } from "./star-path";

/** Chiusura: la stella del logo, enorme, si disegna mentre la sezione entra. */
export function FinalStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const star = starRef.current;
    if (!section || !star || prefersReducedMotion()) return;
    return runWhileVisible(section, () => {
      const entered = clamp01(1 - section.getBoundingClientRect().top / window.innerHeight);
      star.style.strokeDashoffset = String(1 - entered);
      star.style.fillOpacity = String(clamp01((entered - 0.75) * 4));
      star.style.transform = `translate(-50%, -50%) rotate(${((1 - entered) * -28).toFixed(2)}deg) scale(${(1.5 - entered * 0.5).toFixed(3)})`;
    });
  }, []);

  return (
    <section className="final" ref={sectionRef} data-tone="blue">
      <svg
        className="final-star"
        ref={starRef}
        viewBox={`0 0 ${STAR_WIDTH} ${STAR_HEIGHT}`}
        aria-hidden="true"
      >
        <path d={STAR_PATH} pathLength={1} fillRule="evenodd" />
      </svg>
      <div className="final-copy">
        <h2 className="display display-hero">Adesso tocca a te.</h2>
        <p>Raccontaci la tua attività, il problema da risolvere o il progetto che rimandi da troppo tempo.</p>
        <a className="button button-light" href={instagramUrl} target="_blank" rel="noreferrer">
          Scrivici su Instagram
        </a>
      </div>
    </section>
  );
}
