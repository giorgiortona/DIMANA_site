"use client";

import { useEffect, useRef } from "react";
import { AI_FILM_SRC, aiFormats, aiLines } from "./content";
import {
  createProgram,
  fitCanvas,
  FULLSCREEN_VERTEX,
  prefersReducedMotion,
  ramp,
  runWhileVisible,
  stickyProgress,
} from "./stage";

/** Seta liquida nei colori del marchio, che si increspa a ogni cambio di frase. */
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 color;
uniform float uAspect, uTime, uPulse, uDim;
uniform vec2 uMouse;

float silk(vec2 p) {
  float t = uTime * 0.22;
  p += (uMouse - p) * 0.28 * exp(-dot(p - uMouse, p - uMouse) * 1.6);
  for (float i = 1.0; i < 6.0; i++) {
    p += (0.62 + uPulse * 0.3) / i * sin(p.yx * i * 1.15 + t * (1.0 + i * 0.13) + i * vec2(1.7, 4.1));
  }
  return sin(p.x * 1.3 + p.y * 0.9);
}

void main() {
  vec2 p = (vUv * 2.0 - 1.0) * vec2(uAspect, 1.0) * (1.05 - uPulse * 0.35);
  float e = 0.012;
  float h = silk(p);
  vec3 n = normalize(vec3(h - silk(p + vec2(e, 0)), h - silk(p + vec2(0, e)), e * 2.6));
  vec3 light = normalize(vec3(-0.45, 0.6, 0.66));
  float diffuse = max(dot(n, light), 0.0);
  float shine = pow(max(dot(reflect(-light, n), vec3(0, 0, 1)), 0.0), 22.0);
  float rim = pow(1.0 - n.z, 2.0);

  vec3 ink = vec3(0.024, 0.035, 0.1);
  vec3 blue = vec3(0.31, 0.44, 1.0);
  vec3 c = mix(ink, blue, smoothstep(0.15, 1.0, diffuse) * (0.45 + 0.55 * smoothstep(-1.0, 1.0, h)));
  c += vec3(0.72, 0.82, 1.0) * shine * 0.75 + blue * rim * 0.16;
  color = vec4(mix(c, ink, uDim), 1.0);
}`;

const FRASI = aiLines.length;

export function AiStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    const lines = Array.from(section.querySelectorAll<HTMLElement>(".ai-line"));
    const details = section.querySelector<HTMLElement>(".ai-details");
    const veil = section.querySelector<HTMLElement>(".ai-veil");
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const gl = canvas?.getContext("webgl2", { antialias: false }) ?? null;
    const program = gl ? createProgram(gl, FULLSCREEN_VERTEX, FRAGMENT) : null;
    const at = Object.fromEntries(
      ["uAspect", "uTime", "uPulse", "uDim", "uMouse"].map((name) => [
        name,
        gl && program ? gl.getUniformLocation(program, name) : null,
      ]),
    );

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (event: PointerEvent) => {
      const { innerWidth: w, innerHeight: h } = window;
      mouse.tx = ((event.clientX / w) * 2 - 1) * (w / h);
      mouse.ty = 1 - (event.clientY / h) * 2;
    };
    if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true });

    let smooth = -1;

    const stop = runWhileVisible(section, (time) => {
      const target = stickyProgress(section) * FRASI;
      smooth = smooth < 0 ? target : smooth + (target - smooth) * 0.14;
      const p = smooth;

      let pulse = 0;
      lines.forEach((line, index) => {
        // La prima frase è già lì all'ingresso, le altre arrivano da vicino.
        const enter = index === 0 ? 1 : ramp(p, index - 0.22, index + 0.06);
        const leave = ramp(p, index + 0.62, index + 0.88);
        line.style.opacity = String(enter * (1 - leave));
        line.style.transform = `scale(${(1 + (1 - enter) * 0.9 - leave * 0.35).toFixed(4)})`;
        line.style.filter = `blur(${((1 - enter) * 18 + leave * 10).toFixed(1)}px)`;
        pulse = Math.max(pulse, Math.sin(Math.PI * ramp(p, index + 0.6, index + 1.1)));
      });

      const end = ramp(p, FRASI - 0.22, FRASI - 0.02);
      if (details) {
        details.style.opacity = String(end);
        details.style.visibility = end > 0 ? "visible" : "hidden";
        details.style.transform = `translate3d(0, ${((1 - end) * 80).toFixed(1)}px, 0)`;
      }
      if (veil) veil.style.opacity = String(end * 0.7);

      if (!canvas || !gl || !program) return;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      // Superficie morbida: a mezza risoluzione non si nota, e la GPU ringrazia.
      fitCanvas(canvas, coarse ? 0.6 : 0.8);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.uniform1f(at.uAspect, canvas.clientWidth / canvas.clientHeight);
      gl.uniform1f(at.uTime, time / 1000);
      gl.uniform1f(at.uPulse, pulse);
      gl.uniform1f(at.uDim, end * 0.72);
      gl.uniform2f(at.uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    });

    return () => {
      stop();
      window.removeEventListener("pointermove", onPointer);
      if (gl) gl.deleteProgram(program);
    };
  }, []);

  return (
    <section className="ai" id="pubblicita" ref={sectionRef} data-tone="ink">
      <div className="ai-sticky">
        {AI_FILM_SRC ? (
          <>
            <video className="ai-film" src={AI_FILM_SRC} autoPlay muted loop playsInline aria-hidden="true" />
            <div className="ai-veil" aria-hidden="true" />
          </>
        ) : (
          <canvas className="stage-canvas" ref={canvasRef} aria-hidden="true" />
        )}

        <h2 className="ai-lines">
          {aiLines.map((line) => (
            <span className="ai-line" key={line}>
              {line}{" "}
            </span>
          ))}
        </h2>

        <div className="ai-details">
          <p className="display">Pubblicità con l’intelligenza artificiale. La visione resta nostra.</p>
          <ul>
            {aiFormats.map((format) => (
              <li key={format.title}>
                <h3>{format.title}</h3>
                <p>{format.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
