"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { prefersReducedMotion } from "./stage";

/** Scorrimento rifinito per rotella e trackpad; sul touch resta quello nativo. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.15, wheelMultiplier: 0.9, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
