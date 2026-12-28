import glyphs from './glyphs.json';
export type Ctx = CanvasRenderingContext2D;
export type Rect = (x: number, y: number, w: number, h: number, c: string) => void;
export const INK = '#1b1a2e';

export function canvas(w: number, h: number, draw: (r: Rect, g: Ctx) => void, outline?: string): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  draw((x, y, rw, rh, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(rw), Math.round(rh)); }, g);
  if (outline) {
    const src = g.getImageData(0, 0, w, h).data; g.fillStyle = outline;
    const on = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && src[(y * w + x) * 4 + 3] > 40;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) g.fillRect(x, y, 1, 1);
  }
  return c;
}
/** Pixels from one character to the next: 7 for Latin, 13 for Chinese and Japanese. */
const step = (ch: string) => ch.charCodeAt(0) < 128 ? 7 : 13;
export const textW = (t: string) => [...t].reduce((n, ch) => n + step(ch), -1);
/** Draws sign lettering, 12px tall. */
export function zh(r: Rect, text: string, x: number, y: number, c: string, vertical = false, scale = 1) {
  let across = 0;
  [...text].forEach((ch, i) => {
    const rows = (glyphs as Record<string, number[]>)[ch], ox = x + (vertical ? 0 : across * scale); across += step(ch); if (!rows) return;
    const oy = y + (vertical ? i * 14 * scale : 0);
    rows.forEach((bits, yy) => { for (let xx = 0; xx < 12; xx++) if (bits >> xx & 1) r(ox + xx * scale, oy + yy * scale, scale, scale, c); });
  });
}
/** Latin lettering from the same pixel font, 7px per letter. */
export function latin(r: Rect, text: string, x: number, y: number, c: string, scale = 1) { [...text].forEach((ch, i) => zh(r, ch, x + i * 7 * scale, y, c, false, scale)); }
export function rng(seed: number) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
export function disc(r: Rect, cx: number, cy: number, rad: number, c: string) {
  for (let y = -rad; y <= rad; y++) { const w = Math.floor(Math.sqrt(rad * rad - y * y + rad * 0.6)); r(cx - w, cy + y, w * 2 + 1, 1, c); }
}
/** Boat seen from the side. The deck at `y` is the only bright, level edge: it is the widest part, and all below is one plain hull that narrows to the water, so nobody aims for a lower "floor". */
export function boat(r: Rect, w: number, y: number, h: number, hull: string, plank: string, o: { ports?: string; name?: string; ink?: string } = {}) {
  r(0, y, w, 4, '#fff6dc'); r(0, y + 4, w, 2, INK);
  for (let i = 6; i < h; i++) { const k = 6 + (i / h) ** 2 * 13; r(k, y + i, w - k * 2, 1, hull); }
  for (let x = 14; x < w - 12; x += 12) for (let i = 6; i < h; i++) { const k = 8 + (i / h) ** 2 * 13; if (x > k && x < w - k) r(x, y + i, 1, 1, plank); }
  if (o.name) zh(r, o.name, Math.round(w / 2 - textW(o.name) / 2), y + 8, o.ink ?? '#fff6dc');
  else if (o.ports) for (let x = 20; x < w - 18; x += 12) disc(r, x, y + 13, 2, o.ports);
}
