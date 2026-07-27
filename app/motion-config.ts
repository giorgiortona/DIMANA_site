// Direzione motion unica per tutto il sito (una ease, una scala di durate).
// EASE è la versione GSAP di --ease: cubic-bezier(0.16, 1, 0.3, 1).
export const EASE = "expo.out";
export const EASE_CSS = [0.16, 1, 0.3, 1] as const;
export const EASE_WIPE = [0.76, 0, 0.24, 1] as const;
export const DURATION = { fast: 0.3, base: 0.6, slow: 1.1 } as const;
