import { canvas, disc, INK, Rect, rng, textW, zh } from './px';
import { G, Visual, ZoneTheme } from '../sim/types';
import { clouds, Layer, sky } from './backdrops';

/* Paris art. No transport logos or real brands.
   Rule for the whole game: only things you can stand on get a dark outline and a light top. */
const W = 800, H = 224;
type Ctx = CanvasRenderingContext2D;
const veil = (r: Rect, g: Ctx, w: number, h: number, c: string) => { g.globalCompositeOperation = 'source-atop'; r(0, 0, w, h, c); g.globalCompositeOperation = 'source-over'; };
const mid = (r: Rect, t: string, cx: number, y: number, c: string, s = 1) => zh(r, t, Math.round(cx - textW(t) * s / 2), y, c, false, s);
const spire = (r: Rect, cx: number, y: number, w: number, h: number, c: string) => { for (let i = 0; i < h; i++) { const k = 1 + (w - 1) * i / h; r(cx - k / 2, y + i, k, 1, c); } };
/** Tall egg-shaped dome. */
const dome = (r: Rect, cx: number, base: number, w: number, h: number, c: string, lit: string) => { for (let i = 0; i < h; i++) { const k = Math.pow(1 - (i / h) ** 2.1, 0.62) * w; r(cx - k / 2, base - i, k, 1, c); r(cx - k * 0.36, base - i, k * 0.22, 1, lit); } r(cx - 1, base - h - 5, 2, 6, lit); };

export function paSprite(kind: string, f = 0): HTMLCanvasElement | undefined {
  switch (kind) {
    case 'beret': return canvas(18, 17, r => { // French bulldog in a red beret
      if (f === 2) { r(2, 12, 14, 3, '#b9b0b4'); r(2, 10, 7, 2, '#d8313a'); r(4, 13, 1, 1, INK); r(13, 12, 2, 2, '#f6f0ea'); return; }
      r(7, 8, 9, 5, '#b9b0b4'); r(8, 11, 6, 2, '#f6f0ea'); r(15, 7, 1, 2, '#b9b0b4'); r(1, 5, 8, 7, '#c9c0c4'); r(1, 9, 6, 3, '#f6f0ea'); r(1, 8, 2, 1, INK); r(4, 6, 2, 2, '#fff'); r(4, 6, 1, 2, INK); r(7, 3, 2, 3, '#968c92'); r(1, 3, 6, 2, '#d8313a'); r(2, 2, 6, 1, '#f0605a'); r(4, 1, 1, 1, '#d8313a'); r(7, 11, 2, 1, '#3f7fb8');
      r(f ? 6 : 8, 13, 2, 3, '#968c92'); r(f ? 13 : 11, 13, 2, 3, '#968c92');
    }, INK);
    case 'gargoyle': return canvas(24, 18, r => {
      if (f === 2) { r(3, 9, 18, 3, '#8a90a4'); return; }
      r(7, 8, 9, 5, '#8a90a4'); r(3, 5, 6, 6, '#a4aabc'); r(3, 3, 1, 2, '#e8e0d0'); r(7, 3, 1, 2, '#e8e0d0'); r(1, 8, 3, 2, '#a4aabc'); r(4, 6, 2, 2, '#ffe27a'); r(4, 6, 1, 2, '#c3272b'); r(16, 10, 4, 1, '#8a90a4'); r(20, 9, 2, 3, '#a4aabc'); r(8, 13, 2, 2, '#6c7288'); r(13, 13, 2, 2, '#6c7288');
      if (f === 0) { r(10, 3, 8, 5, '#6c7288'); r(13, 1, 7, 3, '#8a90a4'); } else { r(10, 10, 8, 4, '#6c7288'); r(13, 13, 6, 3, '#8a90a4'); }
    }, INK);
    case 'snail': return canvas(19, 18, r => {
      const o = f === 3 ? 2 : 0;
      if (f >= 2) { disc(r, 9, 10, 6, '#e09a4a'); disc(r, 9, 10, 4, '#a8622e'); disc(r, 9, 10, 2, '#f4c07a'); r(8 + o - 1, 5, 2, 3, '#ffe2b0'); r(4 + o, 12, 2, 1, '#ffe2b0'); r(3, 15, 13, 1, '#a8622e'); return; }
      r(2, 13, 15, 3, '#c8d48a'); r(f ? 16 : 17, 14, 1, 2, '#c8d48a'); r(1, 7, 4, 8, '#c8d48a'); r(1, 3, 1, 5, '#c8d48a'); r(4, 3, 1, 5, '#c8d48a'); r(0, 2, 2, 2, '#fff'); r(4, 2, 2, 2, '#fff'); r(0, 3, 1, 1, INK); r(4, 3, 1, 1, INK); r(1, 11, 2, 1, INK);
      disc(r, 11, 8, 5, '#e09a4a'); disc(r, 11, 8, 3, '#a8622e'); disc(r, 11, 8, 1, '#f4c07a'); r(8, 4, 3, 1, '#ffe2b0');
    }, INK);
    case 'moped': return canvas(24, 22, r => { // delivery scooter with a bread box
      const y = f === 2 ? 6 : 0; r(2, y + 5, 2, 9 - y / 2, '#5a6484'); r(1, y + 4, 5, 2, '#5a6484'); r(3, 12, 17, 4, '#3f9ac0'); r(3, 11, 5, 3, '#6fc4e0'); r(9, y / 2 + 9, 7, 3, '#5b3a2a'); r(1, y + 7, 2, 2, '#fff0a0');
      r(13, y + 3, 9, 9 - y / 2, '#fff2da'); r(13, y + 5, 9, 2, '#d8313a'); if (f !== 2) for (const x of [14, 17, 20]) { r(x, 0, 2, 4, '#e0a050'); r(x, 0, 1, 3, '#ffd9a0'); }
      r(4, y / 2 + 9, 2, 2, '#fff'); r(4, y / 2 + 9, 1, 2, INK); for (const x of [3, 15]) { r(x, 16, 5, 5, '#3a3a4e'); r(x + (f ? 1 : 2), 18, 2, 1, '#d6dbe6'); }
    }, INK);
    case 'croissant': return canvas(18, 18, r => { r(5, 5, 8, 4, '#f0b04a'); r(3, 7, 4, 5, '#e09838'); r(11, 7, 4, 5, '#e09838'); r(2, 10, 3, 4, '#d08028'); r(13, 10, 3, 4, '#d08028'); r(6, 5, 2, 4, '#ffd98a'); r(10, 5, 1, 4, '#b86e20'); r(6, 4, 6, 1, '#ffd98a'); r(4, 8, 1, 3, '#ffd98a'); r(12, 8, 1, 4, '#b86e20'); r(7, 9, 1, 1, INK); r(10, 9, 1, 1, INK); }, INK);
    case 'chocolat': return canvas(18, 18, r => { r(4, 5, 10, 9, '#ffd6e0'); r(5, 6, 8, 2, '#8a4a2c'); r(6, 4, 5, 2, '#fff'); r(7, 3, 3, 1, '#fff'); r(4, 10, 10, 1, '#d8313a'); r(14, 7, 2, 1, '#ffd6e0'); r(15, 8, 1, 3, '#ffd6e0'); r(14, 11, 1, 1, '#ffd6e0'); r(2, 14, 14, 2, '#fff4ea'); }, INK);
    case 'macarons': return canvas(18, 18, r => { [['#f49ac0', 11], ['#a8d88a', 6], ['#ffd45a', 1]].forEach(([c, y]) => { const n = y as number; r(4, n + 1, 10, 2, c as string); r(5, n, 8, 1, '#fff4ea'); r(4, n + 3, 10, 1, '#fff4ea'); r(4, n + 4, 10, 1, c as string); }); }, INK);
    case 'macaron': return canvas(18, 18, r => { r(5, 6, 8, 2, '#f49ac0'); r(6, 5, 6, 1, '#ffc8de'); r(5, 8, 8, 1, '#fff4ea'); r(5, 9, 8, 2, '#f49ac0'); r(6, 11, 6, 1, '#d8709c'); }, INK);
    case 'postcardP': return canvas(18, 18, r => { r(2, 4, 14, 10, '#fdf7e6'); r(3, 5, 7, 8, '#f4b8c4'); r(6, 5, 1, 3, '#6b4a5c'); r(5, 8, 3, 2, '#6b4a5c'); r(4, 10, 2, 3, '#6b4a5c'); r(7, 10, 2, 3, '#6b4a5c'); r(12, 5, 1, 3, '#3f6fb8'); r(14, 5, 1, 3, '#d8313a'); r(11, 10, 4, 1, '#9aa'); r(11, 12, 4, 1, '#9aa'); }, INK);
    case 'fleur': case 'fleur2': return canvas(16, 16, r => { r(0, 0, 16, 16, '#6e0f1c'); r(1, 1, 14, 14, kind === 'fleur2' ? '#f0484a' : '#d92b35'); r(1, 1, 14, 1, '#ff8a7a'); r(7, 2, 2, 11, '#ffd45a'); r(6, 4, 4, 4, '#ffd45a'); r(3, 5, 2, 3, '#ffd45a'); r(11, 5, 2, 3, '#ffd45a'); r(4, 7, 2, 2, '#ffd45a'); r(10, 7, 2, 2, '#ffd45a'); r(4, 9, 8, 1, '#fff0a8'); r(5, 11, 2, 1, '#ffd45a'); r(9, 11, 2, 1, '#ffd45a'); });
    case 'gaslamp': return canvas(20, 48, r => { const c = f ? '#2f7d5a' : '#7f8c8a'; r(9, 16, 2, 30, c); r(7, 24, 6, 2, c); r(6, 42, 8, 5, c); r(5, 5, 10, 11, f ? '#ffd95a' : '#b4b8bc'); r(7, 7, 6, 7, f ? '#fffbd8' : '#c6cacc'); r(4, 4, 12, 2, c); r(6, 2, 8, 2, c); r(9, 1, 2, 1, c); r(5, 15, 10, 1, c); }, INK);
  }
  return undefined;
}

export function paVisual(v: Visual) {
  const w = v.w * 16;
  if (v.kind === 'gallery') return canvas(w + 4, 22, r => { // carved cathedral balcony
    r(0, 0, w + 4, 11, INK); r(1, 0, w + 2, 2, '#fffdf0'); r(1, 2, w + 2, 8, '#dcc8a4'); for (let x = 4; x < w; x += 8) { r(x, 4, 4, 6, '#a48c70'); r(x + 1, 3, 2, 1, '#a48c70'); } for (const x of [5, w - 5]) { r(x, 11, 4, 4, '#c8b494'); r(x + 1, 15, 2, 3, '#c8b494'); }
  });
  return canvas(w + 4, 16, r => { // riveted iron step
    r(0, 0, w + 4, 12, INK); r(1, 0, w + 2, 2, '#fff2d8'); r(1, 2, w + 2, 2, '#e09a68'); r(1, 4, w + 2, 7, '#8a4f48'); for (let x = 2; x < w; x += 8) for (let i = 0; i < 6; i++) { r(x + i, 4 + i, 1, 1, '#f0b888'); r(x + i, 9 - i, 1, 1, '#f0b888'); } r(1, 10, w + 2, 1, '#e09a68');
  });
}
/** A lamp you can stand on: `lit` bright and solid, else a faint outline showing where it will come back. */
export function glowTile(set: number, lit: boolean) {
  const c = set ? ['#ff9ac0', '#d85a94'] : ['#ffd84a', '#e09a20'];
  return canvas(16, 20, r => {
    if (!lit) { for (let x = 1; x < 15; x += 4) { r(x, 1, 2, 1, c[0] + '90'); r(x, 9, 2, 1, c[0] + '90'); } r(6, 4, 4, 3, c[0] + '50'); return; }
    r(0, 0, 16, 11, INK); r(0, 0, 16, 2, '#ffffff'); r(1, 2, 14, 7, c[1]); disc(r, 7, 5, 3, c[0]); r(6, 3, 3, 3, '#fffbe0'); r(1, 3, 2, 5, c[0]); r(13, 3, 2, 5, c[0]); r(3, 12, 10, 1, c[0] + '70'); r(5, 14, 6, 1, c[0] + '40');
  });
}

const deck = (r: Rect, w: number, y = 0) => { r(0, y, w, 3, '#fff6dc'); r(0, y + 3, w, 2, INK); };
export function paVehicle(kind: string, w: number): { c: HTMLCanvasElement; oy: number } | undefined {
  if (kind === 'balloon') return { oy: 0, c: canvas(w, 84, (r, g) => { // you stand on the flat crown; the basket hangs below
    const cs = ['#e2504a', '#fff2da', '#3f86c0', '#fff2da'], n = 8;
    for (let y = 5; y < 52; y++) { const t = (y - 5) / 47, k = (t < 0.35 ? 0.84 + Math.sin(t / 0.35 * Math.PI / 2) * 0.16 : Math.cos((t - 0.35) / 0.65 * 1.25)) * w; for (let i = 0; i < n; i++) r(w / 2 - k / 2 + k * i / n, y, k / n + 1, 1, cs[i % 4]); }
    r(2, 24, w - 4, 3, '#ffd45a'); r(w / 2 - 6, 52, 1, 12, '#8a6a4a'); r(w / 2 + 5, 52, 1, 12, '#8a6a4a'); r(w / 2 - 7, 63, 14, 10, '#b87a42'); r(w / 2 - 7, 63, 14, 2, '#e8b878'); r(w / 2 - 7, 68, 14, 1, '#8a5528');
    veil(r, g, w, 84, '#fff4e818'); deck(r, w);
  }) };
  if (kind === 'peniche') return { oy: 0, c: canvas(w, 40, r => {
    deck(r, w); r(3, 5, w - 6, 13, '#d4eef4'); r(3, 5, w - 6, 1, '#fff'); for (let x = 10; x < w - 6; x += 11) r(x, 5, 1, 13, '#5f98ac'); r(3, 11, w - 6, 1, '#a4d0dc'); r(0, 18, w, 3, '#e2504a'); r(0, 21, w, 11, '#fff6e6'); r(4, 32, w - 8, 5, '#3f6f8c'); if (w < 90) mid(r, 'SEINE', w / 2, 20, '#3f6f8c');
  }) };
  if (kind === 'metro12') return { oy: 0, c: canvas(w, 34, r => { // white and sea-green car
    deck(r, w); r(1, 5, w - 2, 21, '#f6f8f4'); r(1, 20, w - 2, 6, '#2f9a80'); r(1, 5, w - 2, 2, '#2f9a80'); for (let x = 6; x + 13 < w; x += 26) { r(x, 8, 12, 9, '#5a7484'); r(x, 8, 12, 2, '#a8c8d0'); if (x + 24 < w) { r(x + 14, 8, 10, 17, '#cfe0dc'); r(x + 15, 9, 3, 7, '#5a7484'); r(x + 20, 9, 3, 7, '#5a7484'); r(x + 19, 8, 1, 17, '#7f9a98'); } } for (const x of [8, 20, w - 28, w - 16]) r(x, 26, 8, 8, '#2b2b3c');
  }) };
  return undefined;
}

/** Lattice tower. `h` tall, legs `w` apart at the foot. */
function eiffel(r: Rect, cx: number, base: number, w: number, h: number, c: string, d: string, gold: string) {
  const half = (t: number) => w / 2 * (0.035 + 0.965 * Math.pow(1 - t, 2.5)); // t: 0 foot, 1 top
  for (let i = 0; i < h; i++) { const t = i / h, o = half(t), y = base - i, leg = Math.max(1, o * 0.42); if (t < 0.56) { r(cx - o, y, leg, 1, c); r(cx + o - leg, y, leg, 1, c); if (i % 6 < 3) { r(cx - o + leg * 0.3, y, leg * 0.4, 1, d); r(cx + o - leg * 0.7, y, leg * 0.4, 1, d); } } else { r(cx - o, y, o * 2 + 1, 1, i % 4 ? c : d); } }
  for (let a = 0; a <= 180; a += 1) { const k = half(0.05) * 0.68; r(cx + Math.cos(a * Math.PI / 180) * k, base - h * 0.03 - Math.sin(a * Math.PI / 180) * h * 0.13, 2, 2, d); }
  for (const [t, th] of [[0.19, 0.03], [0.37, 0.024], [0.88, 0.02]]) { const o = half(t) + h * 0.018; r(cx - o, base - h * (t + th), o * 2, h * th, d); r(cx - o, base - h * (t + th), o * 2, Math.max(1, h * 0.006), gold); }
  r(cx - 0.5, base - h - h * 0.07, 1, h * 0.08, d);
}
function sacre(r: Rect, cx: number, base: number, s: number, a: string, b: string, win: string) {
  const R = (x: number, y: number, w: number, h: number, c: string) => r(cx + x * s, base - y * s, w * s, h * s, c);
  R(-58, 48, 116, 48, a); for (const x of [-42, 42]) { R(x - 12, 66, 24, 20, a); for (const k of [-8, -1, 6]) R(x + k, 62, 3, 11, win); dome(r, cx + x * s, base - 66 * s, 25 * s, 30 * s, a, '#fff'); }
  R(-20, 86, 40, 40, a); R(-22, 88, 44, 3, b); for (let k = -16; k < 17; k += 8) R(k - 1, 82, 4, 16, win); dome(r, cx, base - 88 * s, 42 * s, 52 * s, a, '#fff');
  R(-62, 50, 124, 3, b); for (const x of [-14, 0, 14]) { R(x - 5, 28, 10, 28, win); dome(r, cx + x * s, base - 27 * s, 10 * s, 6 * s, win, win); } for (const x of [-46, -32, 32, 46]) R(x - 2, 34, 5, 16, win); for (let i = 0; i < 16; i++) R(-16 + i, 48 + i, 32 - i * 2, 1, a);
}
/** Cream apartment block with a grey roof; `c` lists wall, line, roof, window. */
function flats(r: Rect, x: number, base: number, w: number, h: number, c: string[]) {
  r(x, base - h, w, h, c[0]); for (let i = 0; i < 18; i++) r(x + Math.min(6, i * 0.35), base - h - i, w - Math.min(12, i * 0.7), 1, c[2]); r(x + 7, base - h - 26, 6, 9, c[1]); for (let k = x + 8; k < x + w - 9; k += 14) { r(k, base - h - 12, 6, 9, c[3]); r(k - 1, base - h - 13, 8, 1, c[0]); }
  for (let y = base - h + 6; y < base - 12; y += 21) { for (let k = x + 5; k < x + w - 6; k += 11) { r(k, y, 5, 13, c[3]); } r(x + 2, y + 14, w - 4, 1, c[1]); } r(x + w - 1, base - h, 1, h, c[1]);
}

export function paDecor(key: string): HTMLCanvasElement | undefined {
  if (key.startsWith('cafe')) { const c = key === 'cafe0' ? '#d9574a' : '#4f8f74', t = key === 'cafe0' ? 'CAFE' : 'BISTRO'; return canvas(104, 74, (r, g) => {
    r(2, 8, 100, 66, '#f2e2c4'); r(2, 0, 100, 10, '#8c98ac'); r(6, 14, 92, 13, c); mid(r, t, 52, 14, '#fff6dc'); r(8, 32, 58, 34, '#7f9cac'); for (const x of [26, 46]) r(x, 32, 2, 34, '#f2e2c4'); r(74, 32, 20, 42, c); r(77, 35, 14, 26, '#a8c8d0'); for (let i = 0; i < 13; i++) r(4 + i * 7.4, 27, 7, 7, i % 2 ? '#fff6dc' : c); for (const x of [16, 42]) { r(x, 58, 14, 2, '#a86c44'); r(x + 6, 60, 2, 14, '#a86c44'); r(x + 5, 54, 3, 4, '#fff'); } veil(r, g, 104, 74, '#fbf2e678');
  }); }
  switch (key) {
    case 'morris': return canvas(30, 74, (r, g) => { r(4, 16, 22, 58, '#3f7a5c'); dome(r, 15, 14, 24, 10, '#3f7a5c', '#6fa88a'); r(1, 13, 28, 4, '#2f6248'); r(6, 21, 18, 44, '#ffe9a8'); r(8, 24, 14, 38, '#e8697a'); mid(r, 'BAL', 15, 28, '#fff6dc'); disc(r, 15, 50, 5, '#ffd45a'); veil(r, g, 30, 74, '#f4f0e478'); });
    case 'lamp': return canvas(18, 60, (r, g) => { r(8, 16, 2, 44, '#4f7a68'); r(5, 54, 8, 6, '#4f7a68'); r(4, 4, 10, 12, '#fff0b0'); r(3, 2, 12, 2, '#4f7a68'); r(6, 0, 6, 2, '#4f7a68'); veil(r, g, 18, 60, '#eaf2ea70'); });
    case 'sacreCoeur': return canvas(176, 214, (r, g) => { sacre(r, 88, 214, 1.4, '#f4f2ea', '#cfd2d2', '#a4b0bc'); veil(r, g, 176, 214, '#e4eef440'); });
    case 'moulin': return canvas(112, 144, (r, g) => { // red windmill on a dance hall
      r(4, 108, 104, 36, '#d8605a'); r(4, 106, 104, 4, '#f4d8b0'); mid(r, 'BAL DU MOULIN', 56, 113, '#fff0c0'); for (let x = 10; x < 104; x += 16) r(x, 129, 9, 15, '#f8d890'); for (let i = 0; i < 58; i++) r(56 - 14 - i * 0.18, 50 + i, 28 + i * 0.36, 1, '#cf4a48'); spire(r, 56, 34, 34, 17, '#a83c44'); for (const y of [64, 84]) r(53, y, 7, 10, '#f8d890');
      for (const a of [0.5, 2.07, 3.64, 5.21]) for (let k = 4; k < 50; k++) { const x = 56 + Math.cos(a) * k, y = 52 + Math.sin(a) * k; r(x, y, 2, 2, '#9a6a5c'); if (k > 12 && k % 4 < 2) for (let q = 1; q < 11; q++) r(x - Math.sin(a) * q, y + Math.cos(a) * q, 1, 1, '#c89a84'); } disc(r, 56, 52, 3, '#ffd45a'); veil(r, g, 112, 144, '#fbeee688');
    });
    case 'metroIn': case 'metroOut': return canvas(48, 74, (r, g) => { // plant-stem ironwork, lamps like flower buds
      r(6, 34, 36, 40, '#4a5560'); for (let i = 0; i < 7; i++) r(8 + i * 2, 42 + i * 5, 32 - i * 2, 2, '#66727c'); for (const x of [2, 43]) { r(x, 20, 3, 54, '#3f8f66'); r(x - 1, 46, 5, 2, '#6fb88c'); disc(r, x + 1, 15, 3, '#ff9a4a'); r(x, 10, 2, 3, '#ffc07a'); } for (let i = 0; i < 42; i++) r(3 + i, 22 - Math.sin(i / 42 * Math.PI) * 5, 2, 3, '#3f8f66'); r(3, 22, 42, 13, '#f6e8b0');
      if (key === 'metroIn') { mid(r, 'METRO', 24, 22, '#2f6f50'); r(20, 61, 8, 5, '#ffd23c'); for (let i = 0; i < 6; i++) r(18 + i, 66 + i, 12 - i * 2, 1, '#ffd23c'); } else { mid(r, 'SORTIE', 24, 22, '#2f6f50'); veil(r, g, 48, 74, '#eef0e878'); }
    });
    case 'books': return canvas(58, 40, (r, g) => { r(2, 4, 54, 3, '#4f7a5c'); r(4, 12, 50, 14, '#5f8f6c'); for (let i = 0; i < 12; i++) r(6 + i * 4, 9 + i % 3, 3, 9, ['#d8605a', '#f0c050', '#5f90b8', '#fff2da'][i % 4]); for (const x of [6, 50]) r(x, 26, 2, 14, '#a49888'); veil(r, g, 58, 40, '#f4ecdc80'); });
    case 'chestnut': return canvas(56, 78, (r, g) => { r(25, 40, 6, 38, '#9a7c64'); for (const [x, y, d, c] of [[28, 22, 18, '#8fae5c'], [15, 32, 11, '#7f9e54'], [42, 32, 11, '#8fae5c'], [24, 15, 11, '#b4c878'], [40, 24, 6, '#b4c878']] as [number, number, number, string][]) disc(r, x, y, d, c); for (const [x, y] of [[18, 20], [30, 12], [38, 28], [26, 32]]) { r(x, y, 2, 5, '#fff2e4'); r(x, y + 3, 2, 2, '#f4b8c4'); } veil(r, g, 56, 78, '#f4eee070'); });
    case 'notreDame': return canvas(208, 172, (r, g) => { const a = '#e4d2ae', b = '#c4ac86', w = '#8c94a4'; // west front
      spire(r, 104, 0, 9, 60, '#a4a0a8'); r(24, 74, 160, 98, a); for (const x of [24, 130]) { r(x, 32, 54, 140, a); r(x - 2, 30, 58, 4, b); for (const k of [9, 31]) { r(x + k, 42, 13, 34, w); r(x + k + 5, 42, 2, 34, b); spire(r, x + k + 6.5, 35, 13, 8, w); } }
      r(22, 80, 164, 3, b); for (let x = 27; x < 184; x += 8) { r(x, 84, 4, 11, w); } r(22, 97, 164, 3, b); disc(r, 104, 118, 15, b); disc(r, 104, 118, 13, '#7f90b8'); for (let i = 0; i < 12; i++) { const n = i * Math.PI / 6; for (let k = 4; k < 13; k++) r(104 + Math.cos(n) * k, 118 + Math.sin(n) * k, 1, 1, i % 2 ? '#f0b0b8' : '#f8e0a0'); } disc(r, 104, 118, 3, '#f8e0a0');
      for (const x of [51, 157]) { r(x - 9, 108, 7, 24, w); r(x + 2, 108, 7, 24, w); } r(22, 137, 164, 3, b); for (const x of [51, 104, 157]) { for (let i = 0; i < 18; i++) r(x - i * 0.8, 141 + i * 0.6, i * 1.6 + 1, 1, b); r(x - 12, 151, 24, 21, b); r(x - 8, 151, 16, 21, '#94786c'); r(x, 151, 1, 21, b); } for (const x of [22, 78, 126, 182]) r(x, 74, 4, 98, b); veil(r, g, 208, 172, '#f0dcc870');
    });
    case 'pyramid': return canvas(150, 92, (r, g) => { for (let i = 0; i < 88; i++) { const k = 1 + i * 1.6; r(75 - k / 2, 4 + i, k, 1, '#b8dce4'); r(75 + k * 0.08, 4 + i, k * 0.42, 1, '#9cc8d6'); } for (let q = -9; q < 10; q++) for (let i = 0; i < 88; i++) { const x = 75 + q * 15 + i * 0.8, x2 = 75 + q * 15 - i * 0.8; if (Math.abs(x - 75) < i * 0.8) r(x, 4 + i, 1, 1, '#eef8fa'); if (Math.abs(x2 - 75) < i * 0.8) r(x2, 4 + i, 1, 1, '#eef8fa'); } r(64, 72, 22, 20, '#7aa4b4'); veil(r, g, 150, 92, '#f8e4d060'); });
    case 'eiffelTower': return canvas(136, 206, (r, g) => { eiffel(r, 68, 206, 128, 188, '#d08a5a', '#a4625a', '#ffe08a'); const q = rng(8); for (let i = 0; i < 90; i++) { const t = q(), o = 64 * (0.035 + 0.965 * (1 - t) ** 2.5); r(68 + (q() > 0.5 ? 1 : -1) * o * (0.62 + q() * 0.35), 206 - t * 188, 1, 1, '#fff6c0'); } r(58, 178, 20, 28, '#6a4458'); r(61, 182, 14, 24, '#ffe6a0'); r(67, 182, 2, 24, '#6a4458'); veil(r, g, 136, 206, '#f8c8b028'); });
    case 'spiral': return canvas(42, 316, (r, g) => { r(18, 0, 6, 316, '#ece8dc'); for (let i = 0; i < 79; i++) { const a = i * 0.32, x = Math.cos(a) * 17, front = Math.sin(a) > 0; r(Math.min(21, 21 + x), i * 4, Math.abs(x), 2, front ? '#dcd6c6' : '#f2eee4'); r(21 + x, i * 4 - 6, 1, 8, '#a8ccb4'); } g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000000b0'; g.fillRect(0, 0, 42, 316); });
    case 'abbesses': case 'concorde': { const t = key === 'abbesses' ? 'ABBESSES' : 'CONCORDE'; return canvas(74, 22, r => { r(0, 0, 74, 22, '#5fa07c'); r(1, 1, 72, 20, '#e8c878'); r(3, 3, 68, 16, '#2f5fa0'); mid(r, t, 37, 5, '#fff'); }); }
    case 'bench': return canvas(40, 14, r => { r(0, 5, 40, 3, '#c8b498'); r(4, 8, 3, 6, '#b4a48c'); r(33, 8, 3, 6, '#b4a48c'); });
    case 'sortie': return canvas(54, 62, (r, g) => { r(4, 0, 46, 62, '#a4a8a4'); for (let i = 0; i < 7; i++) r(4 + i * 4, 56 - i * 6, 46 - i * 4, 6, i % 2 ? '#b8bcb6' : '#acb0aa'); r(4, 3, 46, 14, '#2f5fa0'); mid(r, 'SORTIE', 27, 4, '#fff'); veil(r, g, 54, 62, '#f0eee468'); });
  }
  return undefined;
}

export function paBackdrop(t: ZoneTheme): Layer[] {
  if (t === 'montmartre') return [
    { key: 'psk0', c: sky(['#78b4de', '#8ec2e4', '#a6d0e8', '#bedcea', '#d4e6ea', '#e8ece4', '#f6eedc', '#fcecd4']), speed: 0, y: 0 },
    { key: 'pcl0', c: clouds('#ffffff', '#e6eef2'), speed: 0.05, y: 0, drift: 4 },
    { key: 'pfa0', c: canvas(W, 190, (r, g) => { const q = rng(15); for (let x = 0; x < W; x++) { const h = 74 + Math.cos((x - 300) / 127.32) * 26; r(x, 190 - h, 1, h, '#b4cca4'); } for (let x = 0; x < W; x += 9) { const h = 74 + Math.cos((x - 300) / 127.32) * 26; if (Math.abs(x - 300) > 66) { r(x, 184 - h + q() * 8, 10, 14, q() > 0.5 ? '#f0e4cc' : '#e4d8c4'); r(x, 181 - h, 10, 5, '#b0bcc8'); } else disc(r, x, 194 - h, 6, '#a4c094'); } for (const m of [250, 350, 640]) { const y = 190 - (74 + Math.cos((m - 300) / 127.32) * 26); for (let i = 0; i < 22; i++) r(m - 5 - i * 0.15, y - 20 + i, 10 + i * 0.3, 1, '#d8a49a'); for (const n of [0.6, 2.17, 3.74, 5.31]) for (let k = 0; k < 16; k++) r(m + Math.cos(n) * k, y - 18 + Math.sin(n) * k, 2, 2, '#c8a498'); } veil(r, g, W, 190, '#e8f0ee48'); }), speed: 0.12, y: 30 },
    { key: 'pmi0', c: canvas(W, 200, (r, g) => { const q = rng(33), cs = ['#f6e8cc', '#f2d8bc', '#fbeedc', '#ecdcc4', '#f4d0c0']; for (let x = 0, i = 0; x < W; i++) { const w = Math.min(W - x, 44 + Math.floor(q() * 24)); flats(r, x, 200, W - x - w < 30 ? W - x : w, 96 + (i % 4) * 11, [cs[i % 5], '#c8b8a0', '#8e9cb2', i % 2 ? '#8aa4b0' : '#94b0ac']); x += W - x - w < 30 ? W - x : w; } for (let x = 20; x < W; x += 96) { disc(r, x, 186, 13, '#94b080'); disc(r, x + 13, 191, 10, '#a4be8c'); } veil(r, g, W, 200, '#fbf6eca0'); }), speed: 0.4, y: 24 },
  ];
  if (t === 'seine') return [
    { key: 'psk1', c: sky(['#8cb0dc', '#a4bce0', '#bcc8e2', '#d2d2de', '#e6dcd6', '#f4e2c8', '#fce4b8', '#ffe6b0']), speed: 0, y: 0 },
    { key: 'pcl1', c: clouds('#fff6ea', '#e8d8d4'), speed: 0.05, y: 4, drift: 3 },
    { key: 'pfa1', c: canvas(W, 260, (r, g) => { const q = rng(24); for (let x = 0; x < W; x += 20) { const h = 24 + q() * 22; r(x, 150 - h, 20, h, q() > 0.5 ? '#dccab4' : '#d2c2b2'); r(x, 146 - h, 20, 5, '#a8b0c0'); } eiffel(r, 620, 150, 66, 122, '#c4a898', '#b49890', '#dcc8b4');
      r(150, 96, 70, 54, '#dccab4'); r(166, 78, 38, 20, '#d2c2b2'); dome(r, 185, 79, 36, 30, '#c8b070', '#ecd890'); r(184, 36, 2, 12, '#d8c078'); // golden dome
      r(0, 150, W, 110, '#a8c0c8'); r(0, 146, W, 6, '#d8ccb8'); for (let o = 0; o < W; o += 200) for (let k = 0; k < 4; k++) { const x = o + k * 50; r(x, 142, 50, 5, '#e0d0b4'); r(x, 146, 8, 22, '#d0bea2'); for (let i = 0; i < 42; i++) { const y = 12 - Math.sin(i / 42 * Math.PI) * 11; r(x + 8 + i, 146, 1, y, '#d8c6aa'); } } for (let i = 0; i < 150; i++) r(q() * W, 170 + q() * 86, 5 + q() * 14, 1, q() > 0.5 ? '#f4e4c4' : '#94b0bc'); veil(r, g, W, 260, '#f4e4d048'); }), speed: 0.1, y: 14 },
    { key: 'pmi1', c: canvas(W, 170, (r, g) => { for (const o of [40, 440]) { r(o, 74, 270, 96, '#ecdcb8'); for (const x of [o - 4, o + 108, o + 220]) { r(x, 58, 54, 112, '#f0e2c2'); for (let i = 0; i < 26; i++) r(x + i * 0.4, 58 - i, 54 - i * 0.8, 1, '#8494ac'); disc(r, x + 27, 46, 5, '#f0e2c2'); } for (let i = 0; i < 14; i++) r(o, 74 - i, 270, 1, '#8494ac'); for (let x = o + 4; x < o + 266; x += 13) { r(x, 82, 6, 20, '#90a4b0'); r(x, 116, 6, 26, '#90a4b0'); r(x + 3, 113, 1, 4, '#90a4b0'); r(x + 9, 78, 2, 90, '#d4c29c'); } r(o - 4, 106, 278, 3, '#d4c29c'); } for (let x = 0; x < W; x += 40) { disc(r, x + 10, 158, 14, '#b0bc88'); disc(r, x + 26, 164, 11, '#bcc894'); } veil(r, g, W, 170, '#faeedab0'); }), speed: 0.35, y: 54 },
  ];
  if (t === 'eiffel') return [
    { key: 'psk2', c: canvas(400, H, (r, g) => { g.drawImage(sky(['#3a3f7c', '#54508e', '#74629c', '#9876a4', '#bc8ca8', '#dca4a4', '#f4bc9c', '#fcd49c']), 0, 0); const q = rng(3); for (let i = 0; i < 40; i++) r(q() * 400, q() * 80, 1, 1, '#fff2d0'); }), speed: 0, y: 0 },
    { key: 'pcl2', c: clouds('#c890a8', '#8c6c9c'), speed: 0.05, y: 16, drift: 2 },
    { key: 'pfa2', c: canvas(W, 280, (r, g) => { const q = rng(46); for (let x = 0; x < W; x += 16) { const h = 18 + q() * 26; r(x, 200 - h, 16, h + 80, q() > 0.5 ? '#84709c' : '#8c78a0'); for (let y = 204 - h; y < 230; y += 7) for (let k = x + 3; k < x + 13; k += 5) if (q() > 0.6) r(k, y, 2, 3, '#fcd8a0'); }
      eiffel(r, 620, 204, 122, 180, '#a87890', '#946884', '#f4c890'); for (let i = 0; i < 80; i++) { const n = q(), o = 61 * (0.035 + 0.965 * (1 - n) ** 2.5); r(620 + (q() > 0.5 ? 1 : -1) * o * (0.62 + q() * 0.35), 204 - n * 180, 1, 1, '#fff0b8'); } veil(r, g, W, 280, '#e0a0a430'); }), speed: 0.1, y: 6 },
    { key: 'pmi2', c: canvas(W, 170, (r, g) => { const q = rng(9); for (let x = 0; x < W; x += 34) { const y = 58 + q() * 12; r(x + 14, y + 10, 4, 110, '#6c5478'); disc(r, x + 16, y, 17, '#80688c'); disc(r, x + 10, y - 6, 9, '#947a98'); } for (let x = 0; x < W; x += 100) { r(x + 44, 66, 2, 104, '#8c7494'); disc(r, x + 44, 62, 4, '#ffe6a0'); } r(0, 104, W, 66, '#7c6888'); veil(r, g, W, 170, '#c890a058'); }), speed: 0.35, y: 104 },
  ];
  return [{ key: 'pmt', c: canvas(400, H, (r, g) => { // white bevelled tiles, vaulted, with framed posters
    r(0, 0, 400, H, '#cdd4d2'); for (let y = 0; y < H; y += 8) for (let x = -8; x < 400; x += 16) { const k = x + (y % 16 ? 8 : 0); r(k, y, 15, 7, '#f0f4f0'); r(k, y, 15, 1, '#ffffff'); r(k + 13, y + 1, 2, 6, '#dfe6e2'); }
    for (let x = 0; x < 400; x += 100) { const c = ['#e8b050', '#d8786a', '#6fa08c', '#7f90c0'][x / 100]; r(x + 18, 58, 58, 76, '#6f9a7c'); r(x + 21, 61, 52, 70, '#d8c078'); r(x + 23, 63, 48, 66, c); if (x % 200) { eiffel(r, x + 47, 122, 34, 46, '#fff2dc', '#fff2dc', '#fff2dc'); } else { disc(r, x + 47, 88, 13, '#fff2dc'); r(x + 34, 106, 26, 3, '#fff2dc'); r(x + 40, 112, 14, 3, '#fff2dc'); } r(x + 88, 0, 5, H, '#b8ccbc'); }
    r(0, 32, 400, 7, '#8fb49c'); for (let x = 0; x < 400; x += 10) r(x + 2, 34, 6, 3, '#d4e4d4'); g.fillStyle = '#f2f4ee88'; g.fillRect(0, 0, 400, H);
  }), speed: 0.5, y: 0 }];
}
