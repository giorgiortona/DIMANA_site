import { STAR_HEIGHT, STAR_PATH, STAR_WIDTH } from "./star-path";

/**
 * Le forme che le particelle compongono. Ognuna è una nuvola di `count` punti
 * xyz contenuta, più o meno, nel cubo da -1 a 1.
 */
type Draw = (ctx: CanvasRenderingContext2D, size: number) => void;

const RASTER = 420;

/** Disegna una sagoma 2D e ne pesca punti a caso, con un po' di spessore. */
const fromDrawing = (count: number, depth: number, draw: Draw) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = RASTER;
  const points = new Float32Array(count * 3);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return points;
  draw(ctx, RASTER);

  const { data } = ctx.getImageData(0, 0, RASTER, RASTER);
  const filled: number[] = [];
  for (let i = 0; i < RASTER * RASTER; i += 1) if (data[i * 4 + 3] > 128) filled.push(i);
  if (!filled.length) return points;

  for (let i = 0; i < count; i += 1) {
    const pixel = filled[Math.floor(Math.random() * filled.length)];
    points[i * 3] = (((pixel % RASTER) + Math.random()) / RASTER) * 2 - 1;
    points[i * 3 + 1] = 1 - ((Math.floor(pixel / RASTER) + Math.random()) / RASTER) * 2;
    points[i * 3 + 2] = (Math.random() - 0.5) * depth;
  }
  return points;
};

const star: Draw = (ctx, size) => {
  const scale = (size * 0.98) / STAR_HEIGHT;
  ctx.translate((size - STAR_WIDTH * scale) / 2, size * 0.01);
  ctx.scale(scale, scale);
  ctx.fill(new Path2D(STAR_PATH), "evenodd");
};

const browser: Draw = (ctx, size) => {
  const u = size / 100;
  ctx.lineWidth = 1.6 * u;
  ctx.beginPath();
  ctx.roundRect(3 * u, 14 * u, 94 * u, 72 * u, 5 * u);
  ctx.moveTo(3 * u, 25 * u);
  ctx.lineTo(97 * u, 25 * u);
  ctx.stroke();
  for (const x of [9, 14, 19]) {
    ctx.beginPath();
    ctx.arc(x * u, 19.5 * u, 1.5 * u, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(10 * u, 34 * u, 38 * u, 7 * u);
  ctx.fillRect(10 * u, 44 * u, 27 * u, 7 * u);
  ctx.fillRect(10 * u, 57 * u, 32 * u, 1.4 * u);
  ctx.fillRect(10 * u, 61 * u, 28 * u, 1.4 * u);
  ctx.beginPath();
  ctx.roundRect(10 * u, 69 * u, 17 * u, 7 * u, 3.5 * u);
  ctx.fill();
  ctx.strokeRect(55 * u, 34 * u, 34 * u, 42 * u);
  // Dentro il riquadro dell'immagine: la stella del marchio.
  ctx.translate(60.5 * u, 40 * u);
  ctx.scale((24 * u) / STAR_WIDTH, (24 * u) / STAR_WIDTH);
  ctx.fill(new Path2D(STAR_PATH), "evenodd");
};

const play: Draw = (ctx, size) => {
  const u = size / 100;
  ctx.lineWidth = 2 * u;
  ctx.beginPath();
  ctx.arc(50 * u, 50 * u, 46 * u, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineJoin = "round";
  ctx.lineWidth = 7 * u;
  ctx.beginPath();
  ctx.moveTo(41 * u, 32 * u);
  ctx.lineTo(71 * u, 50 * u);
  ctx.lineTo(41 * u, 68 * u);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
};

const tenPlus: Draw = (ctx, size) => {
  ctx.font = `800 ${size * 0.56}px Geist, "Helvetica Neue", Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("10+", size / 2, size / 2, size * 0.98);
};

/** Tre dischi impilati: il simbolo del database, ma in volume. */
const database = (count: number) => {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const layer = Math.floor(Math.random() * 3);
    const angle = Math.random() * Math.PI * 2;
    const center = (layer - 1) * 0.66;
    const onSide = Math.random() < 0.55;
    const radius = onSide ? 0.78 : 0.78 * Math.sqrt(Math.random());
    const y = center + (onSide ? (Math.random() - 0.5) * 0.34 : Math.random() < 0.5 ? 0.17 : -0.17);
    const z = Math.sin(angle) * radius;
    // Inclinato verso chi guarda, così si leggono i coperchi.
    points[i * 3] = Math.cos(angle) * radius;
    points[i * 3 + 1] = y * 0.9 - z * 0.42;
    points[i * 3 + 2] = y * 0.42 + z * 0.9;
  }
  return points;
};

/** Nodo toroidale: la soluzione che ancora non ha un nome. */
const knot = (count: number) => {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const t = Math.random() * Math.PI * 2;
    const ring = 0.62 + 0.27 * Math.cos(3 * t);
    const angle = Math.random() * Math.PI * 2;
    const tube = 0.115;
    const out = ring + Math.cos(angle) * tube;
    points[i * 3] = Math.cos(2 * t) * out;
    points[i * 3 + 1] = Math.sin(2 * t) * out;
    points[i * 3 + 2] = 0.34 * Math.sin(3 * t) + Math.sin(angle) * tube;
  }
  return points;
};

export const buildShapes = (count: number) => [
  fromDrawing(count, 0.12, star),
  fromDrawing(count, 0.08, browser),
  fromDrawing(count, 0.16, play),
  database(count),
  knot(count),
  fromDrawing(count, 0.2, tenPlus),
];
