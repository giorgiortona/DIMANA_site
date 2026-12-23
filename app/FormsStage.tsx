"use client";

import { useEffect, useRef } from "react";
import { instagramUrl, steps, type Tone } from "./content";
import { buildShapes } from "./particle-shapes";
import {
  clamp01,
  createProgram,
  fitCanvas,
  prefersReducedMotion,
  ramp,
  runWhileVisible,
  starClip,
  starCoverSize,
  stickyProgress,
} from "./stage";
import { STAR_HEIGHT, STAR_PATH, STAR_WIDTH } from "./star-path";

const VERTEX = `#version 300 es
in vec3 aFrom;
in vec3 aTo;
in vec4 aRandom;
uniform float uMix, uBurst, uTime, uSize, uAspect, uScale;
uniform vec2 uOffset, uMouse, uTilt;
uniform vec3 uColorFrom, uColorTo, uAccentFrom, uAccentTo;
out vec4 vColor;

void main() {
  // Ogni particella parte con un ritardo suo: la forma si sfalda, non sfuma.
  float delay = aRandom.x * 0.3;
  float m = smoothstep(0.0, 1.0, clamp((uMix - delay) / 0.7, 0.0, 1.0));
  vec3 p = mix(aFrom, aTo, m);

  float cy = cos(uTilt.x), sy = sin(uTilt.x), cx = cos(uTilt.y), sx = sin(uTilt.y);
  p.xz = mat2(cy, -sy, sy, cy) * p.xz;
  p.yz = mat2(cx, -sx, sx, cx) * p.yz;

  p *= uScale;
  p += 0.006 * sin(uTime * 1.4 + aRandom.wzy * 40.0);
  p.xy += uOffset * (1.0 - uBurst * 0.8);

  // Una manciata resta libera nell'aria anche a forma composta.
  vec3 scatter = (aRandom.yzw * 2.0 - 1.0) * vec3(uAspect * 1.5, 1.5, 1.9);
  scatter.xy += 0.12 * sin(uTime * 0.25 + aRandom.zw * 30.0);
  float loose = step(0.965, aRandom.x);
  p = mix(p, scatter, loose);

  // Lo scoppio: tutto lo schermo, anche oltre la camera.
  float angle = uBurst * (1.1 + aRandom.y * 1.6);
  vec3 blast = scatter + 0.35 * sin(scatter.yzx * 2.6 + uTime * 0.8);
  blast.xy = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * blast.xy;
  p = mix(p, blast, uBurst * (0.72 + 0.28 * aRandom.z));

  float persp = 2.4 / max(2.4 - p.z, 0.12);
  vec2 screen = p.xy * persp;

  vec2 away = screen - uMouse;
  float dist = length(away);
  screen += normalize(away + 1e-4) * 0.17 * smoothstep(0.36, 0.0, dist) * (0.4 + aRandom.y);

  gl_Position = vec4(screen.x / uAspect, screen.y, 0.0, 1.0);
  gl_PointSize = min(uSize * (0.55 + aRandom.w * 0.9) * persp, uSize * 14.0);

  float near = smoothstep(1.6, 6.0, persp);
  vec3 color = mix(uColorFrom, uColorTo, m);
  vec3 accent = mix(uAccentFrom, uAccentTo, m);
  vColor = vec4(mix(color, accent, step(0.82, aRandom.z)), mix(0.92, 0.4, near));
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 color;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.36, d) * vColor.a;
  if (a < 0.01) discard;
  color = vec4(vColor.rgb * a, a);
}`;

type Rgb = readonly [number, number, number];

/** Colore delle particelle sul rispettivo fondo: principale e accento. */
const PARTICLES: Record<Tone, readonly [Rgb, Rgb]> = {
  paper: [[0.27, 0.39, 0.96], [0.04, 0.06, 0.16]],
  blue: [[1, 1, 1], [0.04, 0.06, 0.16]],
  ink: [[0.45, 0.56, 1], [1, 1, 1]],
};

const LAST = steps.length - 1;

export function FormsStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const underRef = useRef<HTMLDivElement>(null);
  const overRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const under = underRef.current;
    const over = overRef.current;
    if (!section || !canvas || !under || !over || prefersReducedMotion()) return;

    const texts = Array.from(section.querySelectorAll<HTMLElement>(".form-step"));
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const count = coarse ? 13000 : 30000;
    const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "high-performance" });
    const program = gl ? createProgram(gl, VERTEX, FRAGMENT) : null;
    // Senza WebGL la scena resta intera: fondi e testi non dipendono dal canvas.
    if (!program) section.classList.add("no-webgl");

    const uniforms = new Map<string, WebGLUniformLocation | null>();
    const u = (name: string) => {
      if (!uniforms.has(name)) uniforms.set(name, gl!.getUniformLocation(program!, name));
      return uniforms.get(name) ?? null;
    };

    let buffers: WebGLBuffer[] = [];
    let disposed = false;

    const setup = () => {
      if (!gl || !program || disposed) return;
      buffers = buildShapes(count).map((points) => {
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
        return buffer;
      });
      const random = Float32Array.from({ length: count * 4 }, Math.random);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, random, gl.STATIC_DRAW);
      const location = gl.getAttribLocation(program, "aRandom");
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    };
    // Il "10+" è disegnato col font del sito: aspetto che sia pronto.
    document.fonts.ready.then(setup);

    const mouse = { x: 9, y: 9, tx: 9, ty: 9 };
    const onPointer = (event: PointerEvent) => {
      const { innerWidth: w, innerHeight: h } = window;
      mouse.tx = ((event.clientX / w) * 2 - 1) * (w / h);
      mouse.ty = 1 - (event.clientY / h) * 2;
      if (mouse.x === 9) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true });

    let start = 0;
    let smooth = -1;
    let shown = -1;

    const draw = (time: number) => {
      const target = stickyProgress(section) * LAST;
      // Un filo di inerzia: la rotella a scatti non si vede.
      smooth = smooth < 0 ? target : smooth + (target - smooth) * 0.16;
      const p = Math.abs(target - smooth) < 0.0005 ? (smooth = target) : smooth;

      const from = Math.min(LAST - 1, Math.floor(p));
      const phase = clamp01((p - from - 0.2) / 0.6);
      const width = window.innerWidth;
      const height = canvas.clientHeight;
      const landscape = width > height;

      // Il fondo nuovo entra dal buco a forma di stella.
      if (shown !== from) {
        shown = from;
        under.dataset.surface = steps[from].tone;
        over.dataset.surface = steps[from + 1].tone;
      }
      const open = clamp01((phase - 0.12) / 0.66);
      over.style.visibility = open > 0 ? "visible" : "hidden";
      over.style.clipPath =
        open >= 1
          ? "none"
          : starClip(
              width * (landscape ? 0.62 : 0.5),
              height * 0.5,
              starCoverSize(width, height) * open ** 3.2,
              (1 - open) * -1.4,
            );
      section.dataset.tone = steps[open > 0.72 ? from + 1 : from].tone;

      texts.forEach((text, index) => {
        const local = p - index;
        const opacity = 1 - ramp(Math.abs(local), 0.14, 0.27);
        text.style.opacity = String(opacity);
        text.style.visibility = opacity > 0 ? "visible" : "hidden";
        text.style.transform = `translate3d(0, ${(-local * height * 0.34).toFixed(1)}px, 0)`;
      });

      if (!gl || !program || !buffers.length) return;
      if (!start) start = time;
      const intro = 1 - clamp01((time - start) / 1900);
      const seconds = time / 1000;
      const aspect = width / height;
      const density = Math.min(window.devicePixelRatio || 1, 1.5);

      fitCanvas(canvas, density);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      for (const [name, index] of [["aFrom", from], ["aTo", from + 1]] as const) {
        const location = gl.getAttribLocation(program, name);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[index]);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
      }

      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      const lean = coarse || mouse.tx === 9 ? 0 : mouse.x / aspect;

      const first = 1 - ramp(p, 0.2, 0.8);
      const scale = landscape ? 0.66 + 0.18 * first + 0.05 * ramp(p, LAST - 0.8, LAST - 0.2) : Math.min(0.88 * aspect, 0.5);

      gl.uniform1f(u("uMix"), phase);
      gl.uniform1f(u("uBurst"), Math.max(Math.sin(Math.PI * phase) ** 1.3, intro ** 2.4));
      gl.uniform1f(u("uTime"), seconds);
      gl.uniform1f(u("uAspect"), aspect);
      gl.uniform1f(u("uScale"), scale);
      gl.uniform1f(u("uSize"), density * (landscape ? Math.max(2, height / 330) : 1.9));
      gl.uniform2f(u("uOffset"), landscape ? aspect * 0.47 : 0, landscape ? 0 : 0.36);
      gl.uniform2f(u("uMouse"), mouse.x, mouse.y);
      gl.uniform2f(
        u("uTilt"),
        Math.sin(seconds * 0.55) * 0.42 + lean * 0.35,
        Math.sin(seconds * 0.4) * 0.12,
      );
      const [colorFrom, accentFrom] = PARTICLES[steps[from].tone];
      const [colorTo, accentTo] = PARTICLES[steps[from + 1].tone];
      gl.uniform3f(u("uColorFrom"), ...colorFrom);
      gl.uniform3f(u("uColorTo"), ...colorTo);
      gl.uniform3f(u("uAccentFrom"), ...accentFrom);
      gl.uniform3f(u("uAccentTo"), ...accentTo);
      gl.drawArrays(gl.POINTS, 0, count);
    };

    const stop = runWhileVisible(section, draw);

    return () => {
      disposed = true;
      stop();
      window.removeEventListener("pointermove", onPointer);
      if (gl) {
        buffers.forEach((buffer) => gl.deleteBuffer(buffer));
        gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <section className="forms" id="top" ref={sectionRef} data-tone="paper">
      <div className="forms-sticky">
        <div className="forms-surface" ref={underRef} data-surface="paper" aria-hidden="true" />
        <div className="forms-surface" ref={overRef} data-surface="blue" aria-hidden="true" />
        <canvas className="stage-canvas" ref={canvasRef} aria-hidden="true" />

        {steps.map((step, index) => {
          const Title = index === 0 ? "h1" : "h2";
          return (
            <div
              className={index === 0 ? "form-step form-step-first" : "form-step"}
              data-surface={step.tone}
              key={step.title[0]}
            >
              {index === 0 && (
                <svg
                  className="form-step-star"
                  viewBox={`0 0 ${STAR_WIDTH} ${STAR_HEIGHT}`}
                  aria-hidden="true"
                >
                  <path d={STAR_PATH} fillRule="evenodd" />
                </svg>
              )}
              <Title className={index === 0 ? "display display-hero" : "display"}>
                {step.title.map((line) => (
                  <span className="line" key={line}>
                    {line}{" "}
                  </span>
                ))}
              </Title>
              <p>{step.text}</p>
              {index === 0 && (
                <a className="button button-solid" href={instagramUrl} target="_blank" rel="noreferrer">
                  Raccontaci la tua idea
                </a>
              )}
            </div>
          );
        })}
      </div>

      {steps.map(
        (step, index) =>
          step.id && (
            <span
              className="forms-anchor"
              id={step.id}
              key={step.id}
              style={{ "--at": index / LAST } as React.CSSProperties}
            />
          ),
      )}
    </section>
  );
}
