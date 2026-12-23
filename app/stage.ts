import { STAR_CENTER, STAR_HEIGHT, STAR_SILHOUETTE } from "./star-path";

/** Strumenti comuni alle scene a tutto schermo. */

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Rampa morbida da 0 a 1 mentre `value` va da `from` a `to`. */
export const ramp = (value: number, from: number, to: number) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/** Quanto è stata percorsa una sezione con contenuto sticky: 0 all'aggancio, 1 al rilascio. */
export const stickyProgress = (section: HTMLElement) => {
  const travel = section.offsetHeight - window.innerHeight;
  return travel > 0 ? clamp01(-section.getBoundingClientRect().top / travel) : 0;
};

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Ritaglio CSS a forma di stella, `size` = altezza della stella in pixel. */
export const starClip = (x: number, y: number, size: number, rotation = 0) => {
  const scale = size / STAR_HEIGHT;
  const cos = Math.cos(rotation) * scale;
  const sin = Math.sin(rotation) * scale;
  const points = STAR_SILHOUETTE.map(([px, py]) => {
    const dx = px - STAR_CENTER[0];
    const dy = py - STAR_CENTER[1];
    return `${(x + dx * cos - dy * sin).toFixed(1)}px ${(y + dx * sin + dy * cos).toFixed(1)}px`;
  });
  return `polygon(${points.join(",")})`;
};

/** Altezza a cui la stella copre di sicuro tutto lo schermo, da qualunque centro. */
export const starCoverSize = (width: number, height: number) => Math.hypot(width, height) * 9;

/**
 * Chiama `draw` a ogni fotogramma, ma solo mentre l'elemento è vicino allo
 * schermo e la scheda è visibile. Restituisce la funzione di pulizia.
 */
export const runWhileVisible = (element: Element, draw: (time: number) => void) => {
  let frame = 0;
  let near = false;

  const loop = (time: number) => {
    draw(time);
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (near && !document.hidden) frame = requestAnimationFrame(loop);
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      update();
    },
    { rootMargin: "20% 0px" },
  );
  observer.observe(element);
  document.addEventListener("visibilitychange", update);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
};

export const createProgram = (gl: WebGL2RenderingContext, vertex: string, fragment: string) => {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Shader non valido:", gl.getProgramInfoLog(program));
    return null;
  }
  return program;
};

/** Triangolo che copre lo schermo: basta per gli shader a tutto campo. */
export const FULLSCREEN_VERTEX = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/** Adatta la risoluzione del canvas al suo riquadro. Vero se è cambiata. */
export const fitCanvas = (canvas: HTMLCanvasElement, density: number) => {
  const width = Math.max(1, Math.round(canvas.clientWidth * density));
  const height = Math.max(1, Math.round(canvas.clientHeight * density));
  if (canvas.width === width && canvas.height === height) return false;
  canvas.width = width;
  canvas.height = height;
  return true;
};
