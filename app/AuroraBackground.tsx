"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

type Rgb = [number, number, number];

/** Palette d'apertura: fredda e satura, volutamente fuori dal sito. */
const OPENING: Rgb[] = [
  [124, 92, 255],
  [255, 77, 157],
  [34, 211, 238],
  [99, 91, 255],
  [80, 108, 246],
];

/** Palette del sito: l'apertura ci scivola sopra mentre si scorre. */
const BRAND: Rgb[] = [
  [80, 108, 246],
  [134, 216, 255],
  [185, 242, 255],
  [80, 108, 246],
  [134, 216, 255],
];

const BASE_OPENING: Rgb = [8, 11, 30];
const BASE_BRAND: Rgb = [244, 249, 255];

const BLOBS = [
  { x: 0.24, y: 0.3, r: 0.62, sx: 0.9, sy: 0.62, ax: 0.16, ay: 0.13, phase: 0 },
  { x: 0.76, y: 0.26, r: 0.55, sx: -0.71, sy: 0.84, ax: 0.15, ay: 0.12, phase: 1.7 },
  { x: 0.6, y: 0.74, r: 0.66, sx: 0.62, sy: -0.55, ax: 0.18, ay: 0.14, phase: 3.1 },
  { x: 0.14, y: 0.78, r: 0.48, sx: -0.85, sy: -0.7, ax: 0.13, ay: 0.12, phase: 4.4 },
  { x: 0.88, y: 0.62, r: 0.44, sx: 0.75, sy: 0.9, ax: 0.12, ay: 0.15, phase: 5.6 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const mix = (a: Rgb, b: Rgb, t: number) =>
  `${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(
    lerp(a[2], b[2], t),
  )}`;

export function AuroraBackground({
  progress,
  reducedMotion = false,
}: {
  /** 0 in cima all'hero, 1 quando l'hero è uscito: guida il ritorno ai colori del sito. */
  progress?: MotionValue<number>;
  reducedMotion?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!progress) return;
    progressRef.current = progress.get();
    return progress.on("change", (value) => {
      progressRef.current = value;
    });
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const blobs = coarse ? BLOBS.slice(0, 3) : BLOBS;
    let width = 0;
    let height = 0;

    const resize = () => {
      // Il costo di riempimento cresce col quadrato della scala. Qui ci sono
      // solo gradienti morbidi: disegniamo molto più piccolo del video e
      // lasciamo che il CSS interpoli, così non si vede la differenza.
      const scale = coarse ? 0.4 : 0.5;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const draw = (time: number) => {
      const p = Math.min(1, Math.max(0, progressRef.current));
      const t = time * 0.00013;

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgb(${mix(BASE_OPENING, BASE_BRAND, p)})`;
      ctx.fillRect(0, 0, width, height);

      // Somma additiva: su base scura legge come aurora. Sbiadisce mentre la
      // base schiarisce, così il fondo chiaro del sito non va in saturazione.
      ctx.globalCompositeOperation = "lighter";
      const span = Math.max(width, height);

      blobs.forEach((blob, index) => {
        const open = OPENING[index % OPENING.length];
        const brand = BRAND[index % BRAND.length];
        const color = mix(open, brand, p);
        const x = (blob.x + Math.sin(t * blob.sx + blob.phase) * blob.ax) * width;
        const y = (blob.y + Math.cos(t * blob.sy + blob.phase) * blob.ay) * height;
        const r = blob.r * span * (0.9 + Math.sin(t * 0.7 + blob.phase) * 0.1);

        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, `rgba(${color},${0.5 * (1 - p * 0.88)})`);
        grad.addColorStop(0.45, `rgba(${color},${0.19 * (1 - p * 0.88)})`);
        grad.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });
    };

    resize();

    if (reducedMotion) {
      draw(0);
      const onResize = () => {
        resize();
        draw(0);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let frame = 0;
    let running = true;
    let last = -Infinity;

    // I gradienti si muovono lentissimi: 30 fps sono indistinguibili da 60 e
    // lasciano il doppio del tempo di CPU allo scorrimento e ai nastri.
    const loop = (time: number) => {
      if (!running) return;
      if (time - last >= 32) {
        last = time;
        draw(time);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        frame = requestAnimationFrame(loop);
      }
    };

    // Fermo il loop quando l'hero è fuori campo: sotto non si vede comunque.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running && !document.hidden) {
          running = true;
          frame = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(frame);
        }
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="aurora-canvas" aria-hidden="true" />;
}
