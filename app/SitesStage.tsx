"use client";

import { useEffect, useRef } from "react";
import { sites } from "./content";
import {
  clamp01,
  prefersReducedMotion,
  ramp,
  runWhileVisible,
  starClip,
  starCoverSize,
  stickyProgress,
} from "./stage";

/** Quota di ogni tappa spesa ad aprire la stella; il resto è per leggere. */
const OPENING = 0.58;

/** Ogni cliente prende tutto lo schermo entrando dalla stella del marchio. */
export function SitesStage() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const sticky = section.querySelector<HTMLElement>(".sites-sticky");
    const panels = Array.from(section.querySelectorAll<HTMLElement>(".site-panel"));
    const contents = panels.map((panel) => panel.firstElementChild as HTMLElement);
    if (!sticky) return;

    let smooth = -1;

    return runWhileVisible(section, (time) => {
      const target = stickyProgress(section) * panels.length;
      smooth = smooth < 0 ? target : smooth + (target - smooth) * 0.16;
      const width = window.innerWidth;
      const height = sticky.clientHeight;
      const landscape = width > height;
      const cover = starCoverSize(width, height);

      panels.forEach((panel, index) => {
        const open = clamp01((smooth - index) / OPENING);
        const first = index === 0;
        // La prima stella è già lì, accanto al titolo; le altre nascono al centro.
        const start = first ? Math.min(height * 0.62, width * 0.92) : 0;
        const x = first && landscape ? 0.7 : 0.5;
        const y = first && !landscape ? 0.42 : 0.54;
        const spin = first
          ? Math.sin(time / 2600) * 0.06 * (1 - open) + open * 0.5
          : (1 - open) * (index % 2 ? -1.4 : 1.4);

        panel.style.visibility = first || open > 0 ? "visible" : "hidden";
        panel.style.clipPath =
          open >= 1
            ? "none"
            : starClip(width * x, height * y, start + (cover - start) * open ** 3.3, spin);
        contents[index].style.transform = `scale(${(1.35 - 0.35 * ramp(open, 0.2, 1)).toFixed(4)})`;
      });

      // Mentre la scena se ne va, l'ultimo nome non deve finire sotto l'header.
      const left = section.getBoundingClientRect().bottom / window.innerHeight;
      contents[contents.length - 1].style.opacity = String(ramp(left, 0.55, 0.9));
    });
  }, []);

  return (
    <section className="sites" id="siti" ref={sectionRef} data-tone="ink">
      <div className="sites-sticky">
        <div className="sites-heading">
          <h2 className="display">Loro si fanno già guardare.</h2>
        </div>
        {sites.map((site) => (
          <div className="site-panel" key={site.name} style={{ background: site.color }}>
            <div className="site-content">
              <h3 className="display display-hero">{site.name}</h3>
              <p>{site.text}</p>
              {site.url && (
                <a className="button button-light" href={site.url} target="_blank" rel="noreferrer">
                  Visita il sito
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
