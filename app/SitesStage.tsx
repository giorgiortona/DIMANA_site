"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { sites } from "./content";
import {
  clamp01,
  createProgram,
  fitCanvas,
  FULLSCREEN_VERTEX,
  prefersReducedMotion,
  ramp,
  runWhileVisible,
  starClip,
  starCoverSize,
  stickyProgress,
} from "./stage";

/** Un sito si scioglie nel successivo: il rumore decide dove cede prima. */
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 color;
uniform sampler2D uA, uB;
uniform vec2 uPan;
uniform float uMix, uAspect, uRatio, uTime, uZoom;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3) * 0.15; }

// L'immagine riempie sempre lo schermo; uPan dice quale parte si vede
// quando è più alta: 0 in cima, 1 in fondo.
vec3 site(sampler2D image, float pan, vec2 uv) {
  vec2 seen = uAspect > uRatio ? vec2(1.0, uRatio / uAspect) : vec2(uAspect / uRatio, 1.0);
  vec2 c = vec2((uv.x - 0.5) * seen.x + 0.5, (1.0 - uv.y) * seen.y + pan * (1.0 - seen.y));
  return texture(image, clamp(c, 0.001, 0.999)).rgb;
}

void main() {
  vec2 uv = (vUv - 0.5) / uZoom + 0.5;
  vec2 q = vec2(uv.x * uAspect, uv.y);
  float n = fbm(q * 2.4 + uTime * 0.05);
  float cut = smoothstep(0.0, 0.32, uMix * 1.32 - (n * 0.75 + (1.0 - uv.y) * 0.25));
  vec2 flow = vec2(fbm(q * 3.0 + 3.0), fbm(q * 3.0 + 11.0)) - 0.5;
  float force = sin(3.14159 * uMix);

  vec2 a = uv + flow * uMix * 0.55;
  vec2 b = uv - flow * (1.0 - uMix) * 0.55;
  float split = force * 0.018;
  vec3 colorA = vec3(site(uA, uPan.x, a + vec2(split, 0)).r, site(uA, uPan.x, a).g, site(uA, uPan.x, a - vec2(split, 0)).b);
  vec3 colorB = vec3(site(uB, uPan.y, b + vec2(split, 0)).r, site(uB, uPan.y, b).g, site(uB, uPan.y, b - vec2(split, 0)).b);
  float edge = cut * (1.0 - cut) * 4.0 * force;
  color = vec4(mix(colorA, colorB, cut) + edge * vec3(0.31, 0.44, 1.0) * 0.3, 1.0);
}`;

const LAST = sites.length - 1;
/** Tratto di scorrimento riservato all'apertura della stella. */
const OPENING = 0.24;

export function SitesStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const opening = windowRef.current;
    const canvas = canvasRef.current;
    if (!section || !opening || !canvas || prefersReducedMotion()) return;

    const captions = Array.from(section.querySelectorAll<HTMLElement>(".site-caption"));
    const heading = section.querySelector<HTMLElement>(".sites-heading");
    const fallbacks = Array.from(section.querySelectorAll<HTMLElement>(".site-image"));
    const gl = canvas.getContext("webgl2", { antialias: false });
    const program = gl ? createProgram(gl, FULLSCREEN_VERTEX, FRAGMENT) : null;

    const at = Object.fromEntries(
      ["uA", "uB", "uPan", "uMix", "uAspect", "uRatio", "uTime", "uZoom"].map((name) => [
        name,
        gl && program ? gl.getUniformLocation(program, name) : null,
      ]),
    );

    let textures: WebGLTexture[] = [];
    let portrait: boolean | null = null;
    /** Le texture in uso sono pile? Può restare indietro di un attimo su `portrait`. */
    let loaded = false;
    let disposed = false;

    /** Una texture per sito: la schermata principale, o la pila sui telefoni. */
    const load = async (stacked: boolean) => {
      if (!gl || !program) return;
      const sources = await Promise.all(
        sites.map(async (site) => {
          const images = await Promise.all(
            (stacked ? site.images : site.images.slice(0, 1)).map(async (src) => {
              const image = new window.Image();
              image.src = src;
              await image.decode();
              return image;
            }),
          );
          if (!stacked) return images[0];
          const pile = document.createElement("canvas");
          pile.width = 900;
          pile.height = 675 * images.length;
          const ctx = pile.getContext("2d");
          images.forEach((image, index) => ctx?.drawImage(image, 0, index * 675, 900, 675));
          return pile;
        }),
      );
      // Il telefono può essere stato girato mentre le immagini arrivavano.
      if (disposed || portrait !== stacked) return;
      textures.forEach((texture) => gl.deleteTexture(texture));
      textures = sources.map((source) => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        return texture;
      });
      loaded = stacked;
    };
    let smooth = -1;

    const draw = (time: number) => {
      const target = stickyProgress(section);
      smooth = smooth < 0 ? target : smooth + (target - smooth) * 0.16;
      const width = window.innerWidth;
      const height = section.querySelector<HTMLElement>(".sites-sticky")!.clientHeight;
      const landscape = width > height;
      if (portrait !== !landscape) {
        portrait = !landscape;
        load(portrait).catch(() => {});
      }

      const open = clamp01(smooth / OPENING);
      const small = Math.min(height * 0.62, width * 0.92);
      opening.style.clipPath =
        open >= 1
          ? "none"
          : starClip(
              width * (landscape ? 0.7 : 0.5),
              height * (landscape ? 0.56 : 0.42),
              small + (starCoverSize(width, height) - small) * open ** 3.4,
              Math.sin(time / 2600) * 0.06 * (1 - open) + open * 0.5,
            );
      if (heading) heading.style.opacity = String(1 - ramp(open, 0.3, 0.62));

      const position = clamp01((smooth - OPENING - 0.04) / (1 - OPENING - 0.08)) * LAST;
      const from = Math.min(LAST - 1, Math.floor(position));
      const mix = ramp(position - from, 0.24, 0.8);
      captions.forEach((caption, index) => {
        const opacity = (1 - ramp(Math.abs(position - index), 0.3, 0.5)) * ramp(open, 0.75, 1);
        caption.style.opacity = String(opacity);
        caption.style.visibility = opacity > 0.01 ? "visible" : "hidden";
      });

      // Finché le texture non sono pronte (o senza WebGL) restano le immagini.
      const live = gl && program && textures.length > 0;
      canvas.style.visibility = live ? "visible" : "hidden";
      if (!live) {
        fallbacks.forEach((image, index) => {
          image.style.opacity = String(index === Math.round(position) ? 1 : 0);
        });
        return;
      }

      fitCanvas(canvas, Math.min(window.devicePixelRatio || 1, 1.5));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textures[from]);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, textures[from + 1]);
      gl.uniform1i(at.uA, 0);
      gl.uniform1i(at.uB, 1);
      const pan = (index: number) => (loaded ? clamp01(position - index + 0.5) : 0.5);
      gl.uniform2f(at.uPan, pan(from), pan(from + 1));
      gl.uniform1f(at.uRatio, loaded ? 4 / 9 : 4 / 3);
      gl.uniform1f(at.uMix, mix);
      gl.uniform1f(at.uAspect, canvas.clientWidth / canvas.clientHeight);
      gl.uniform1f(at.uTime, time / 1000);
      gl.uniform1f(at.uZoom, 1 + 0.35 * (1 - ramp(open, 0, 1)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const stop = runWhileVisible(section, draw);
    return () => {
      disposed = true;
      stop();
      if (gl) {
        textures.forEach((texture) => gl.deleteTexture(texture));
        gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <section className="sites" id="siti" ref={sectionRef} data-tone="ink">
      <div className="sites-sticky">
        <div className="sites-heading">
          <h2 className="display">Loro si fanno già guardare.</h2>
        </div>
        <div className="sites-window" ref={windowRef}>
          <div className="sites-screen">
            {sites.map((site) => (
              <Image
                className="site-image"
                key={site.name}
                src={site.images[0]}
                alt={`Il sito di ${site.name}`}
                width={1600}
                height={1200}
                unoptimized
              />
            ))}
            <canvas className="stage-canvas" ref={canvasRef} aria-hidden="true" />
          </div>
          <div className="sites-captions">
            {sites.map((site) => (
              <div className="site-caption" key={site.name}>
                <h3>{site.name}</h3>
                <p>{site.text}</p>
                {site.url && (
                  <a href={site.url} target="_blank" rel="noreferrer">
                    Visita il sito
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
