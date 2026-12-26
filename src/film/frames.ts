const cache = new Map<string, HTMLImageElement>();

export function loadFrame(src: string): HTMLImageElement {
  let img = cache.get(src);
  if (!img) {
    img = new Image();
    img.decoding = "async";
    img.src = src;
    cache.set(src, img);
  }
  return img;
}

export const loadFrames = (srcs: string[]) => srcs.map(loadFrame);

type Size = { w: number; h: number };
const sizes = new WeakMap<HTMLCanvasElement, Size>();
let watch: ResizeObserver | null = null;

/** Match the canvas to its box; returns the drawing context in CSS pixels.
    The box is only measured when it changes: asking the page for sizes on every frame is what makes films stutter. */
export function fit(canvas: HTMLCanvasElement, sharp = 1.5) {
  watch ??= new ResizeObserver((all) => all.forEach((e) => sizes.set(e.target as HTMLCanvasElement, { w: e.contentRect.width, h: e.contentRect.height })));
  let box = sizes.get(canvas);
  if (!box) {
    box = { w: canvas.clientWidth, h: canvas.clientHeight };
    sizes.set(canvas, box);
    watch.observe(canvas);
  }
  const { w, h } = box;
  const dpr = Math.min(window.devicePixelRatio || 1, sharp);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  if (!ctx || !w) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/** where the picture sits: the whole window when the bars are open, the wide strip when they are closed */
export function strip(w: number, h: number, bar: number) {
  const fh = Math.min(0.4184 * w, h - 168);
  const ft = (h - fh) * 0.4;
  return { y: ft * bar, h: h + (fh - h) * bar };
}

type Shot = {
  zoom?: number;
  /** degrees, clockwise */
  turn?: number;
  /** point in the picture (0 to 1) that sits in the middle of the frame */
  cx?: number;
  cy?: number;
  alpha?: number;
};

/** draw a frame like object-fit: cover, with a camera on top. top moves the whole picture down. */
export function drawFrame(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number, shot: Shot = {}, top = 0) {
  if (!img.naturalWidth) return false;
  const { zoom = 1, turn = 0, cx = 0.5, cy = 0.5, alpha = 1 } = shot;
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(w / 2, top + h / 2);
  ctx.rotate((turn * Math.PI) / 180);
  ctx.scale(s, s);
  ctx.drawImage(img, -img.naturalWidth * cx, -img.naturalHeight * cy);
  ctx.restore();
  return true;
}

export const seq = (name: string, n: number, pad = 2) =>
  Array.from({ length: n }, (_, i) => `/film/seq/${name}-${String(i).padStart(pad, "0")}.webp`);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** where t sits between a and b, clamped 0 to 1 */
export const span = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
