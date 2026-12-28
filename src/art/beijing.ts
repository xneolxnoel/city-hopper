import { canvas, disc, INK, Rect, rng, textW, zh } from './px';
import { G, Visual, ZoneTheme } from '../sim/types';
import { clouds, Layer, sky } from './backdrops';

/* Beijing art, lettered in simplified characters. No transport logos or real brands.
   Rule for the whole game: only things you can stand on get a dark outline and a light top. */
const W = 800, H = 224;
type Ctx = CanvasRenderingContext2D;
const veil = (r: Rect, g: Ctx, w: number, h: number, c: string) => { g.globalCompositeOperation = 'source-atop'; r(0, 0, w, h, c); g.globalCompositeOperation = 'source-over'; };
const mid = (r: Rect, t: string, cx: number, y: number, c: string, s = 1) => zh(r, t, Math.round(cx - textW(t) * s / 2), y, c, false, s);
/** Chinese roof with upturned corners: `w` wide at the eaves, `h` tall. */
function roof(r: Rect, cx: number, y: number, w: number, h: number, c: string, dark: string) {
  for (let i = 0; i < h; i++) { const t = i / h, k = w * (0.62 + 0.38 * t * t); r(cx - k / 2, y + i, k, 1, c); }
  for (let k = -w / 2 + 4; k < w / 2 - 3; k += 4) { const s = 0.72; for (let i = 2; i < h; i++) if (Math.abs(k) * (s + 0.28 * i / h) < w * 0.31 + w * 0.19 * (i / h) ** 2 - 2) r(cx + k * (s + 0.28 * i / h), y + i, 1, 1, dark); }
  r(cx - w * 0.31, y - 2, w * 0.62, 3, dark); r(cx - w * 0.31 - 1, y - 4, 3, 4, dark); r(cx + w * 0.31 - 2, y - 4, 3, 4, dark); r(cx - w / 2 - 2, y + h - 3, 4, 2, c); r(cx + w / 2 - 2, y + h - 3, 4, 2, c);
}

export function bjSprite(kind: string, f = 0): HTMLCanvasElement | undefined {
  switch (kind) {
    case 'palacecat': return canvas(18, 17, r => {
      if (f === 2) { r(1, 12, 14, 3, '#f0a848'); r(2, 11, 6, 2, '#ffc878'); r(8, 12, 1, 3, '#c87a28'); r(11, 12, 1, 3, '#c87a28'); r(3, 12, 1, 1, INK); return; }
      r(6, 8, 9, 5, '#f0a848'); for (const x of [8, 10, 12]) r(x, 8, 1, 3, '#c87a28'); r(7, 12, 6, 1, '#fff2dc'); r(2, 4, 8, 6, '#ffbc5c'); r(2, 2, 2, 2, '#f0a848'); r(8, 2, 2, 2, '#f0a848'); r(5, 4, 2, 1, '#c87a28'); r(3, 6, 2, 2, '#e8ff9a'); r(3, 6, 1, 2, INK); r(7, 6, 2, 2, '#e8ff9a'); r(7, 6, 1, 2, INK); r(5, 8, 2, 1, '#ff8a8a'); r(3, 10, 6, 1, '#d8313a'); r(5, 11, 1, 1, '#ffd45a');
      r(15, f ? 5 : 3, 2, f ? 5 : 7, '#f0a848'); r(15, f ? 4 : 2, 1, 2, '#c87a28'); r(f ? 5 : 7, 13, 2, 3, '#ffbc5c'); r(f ? 13 : 11, 13, 2, 3, '#ffbc5c');
    }, INK);
    case 'swallow': return canvas(24, 18, r => { // Beijing swallow kite
      if (f === 2) { r(3, 9, 18, 3, '#4a78c8'); r(8, 9, 6, 1, '#fff'); return; }
      const y = f ? 1 : 0; r(1, 5 + y, 21, 4, '#4a78c8'); r(3, 4 + y, 17, 1, '#4a78c8'); r(1, 8 + y, 5, 1, '#fff'); r(17, 8 + y, 5, 1, '#fff'); r(4, 5 + y, 3, 2, '#ff7a8a'); r(16, 5 + y, 3, 2, '#ff7a8a'); r(8, 2 + y, 7, 10, '#3a5fa8'); r(9, 1 + y, 5, 2, '#3a5fa8'); r(9, 3 + y, 2, 2, '#fff'); r(9, 3 + y, 1, 2, INK); r(12, 3 + y, 2, 2, '#fff'); r(12, 3 + y, 1, 2, INK); r(10, 6 + y, 3, 4, '#fff'); r(11, 7 + y, 1, 2, '#ff7a8a'); r(7, 11 + y, 3, 5, '#4a78c8'); r(13, 11 + y, 3, 5, '#4a78c8'); r(6 - y, 14 + y, 2, 2, '#4a78c8'); r(15 + y, 14 + y, 2, 2, '#4a78c8');
    }, INK);
    case 'stonelion': return canvas(19, 18, r => { // curls into a ball when stomped
      if (f >= 2) { disc(r, 9, 10, 6, '#b9b4b0'); for (const [x, y] of f === 3 ? [[6, 7], [12, 8], [9, 13], [5, 11]] : [[5, 8], [10, 6], [13, 11], [8, 13]]) { r(x, y, 3, 2, '#8a8488'); r(x, y, 1, 1, '#dcd8d2'); } return; }
      disc(r, 7, 6, 5, '#a8a2a2'); for (const [x, y] of [[2, 3], [5, 1], [9, 1], [12, 4], [12, 8]]) r(x, y, 2, 2, '#d6d2cc'); r(3, 4, 8, 7, '#cbc6c0'); r(4, 5, 2, 2, '#fff'); r(4, 5, 1, 2, INK); r(8, 5, 2, 2, '#fff'); r(8, 5, 1, 2, INK); r(6, 7, 2, 1, '#6d666c'); r(4, 9, 6, 1, '#d8565a'); r(4, 9, 1, 1, '#fff'); r(9, 9, 1, 1, '#fff'); r(7, 11, 9, 4, '#b9b4b0'); r(15, 8, 2, 4, '#d6d2cc'); r(6, 12, 3, 2, '#e8b440'); r(f ? 4 : 6, 15, 4, 2, '#a8a2a2'); r(f ? 13 : 11, 15, 4, 2, '#a8a2a2');
    }, INK);
    case 'rickshaw': return canvas(24, 22, r => {
      const flat = f === 2, y = flat ? 10 : 7;
      if (!flat) { r(8, 0, 13, 5, '#d8313a'); r(8, 0, 13, 1, '#ff7a6a'); r(8, 4, 13, 1, '#ffd45a'); r(19, 5, 1, 6, '#8a5a34'); r(9, 5, 1, 4, '#8a5a34'); }
      r(6, y + 3, 16, 14 - y, '#3a5fa8'); r(6, y + 3, 16, 1, '#7a9fe0'); r(10, y + 1, 10, 3, '#ffd45a'); r(1, y + 5, 6, 2, '#8a5a34'); r(1, y + 1, 2, 5, '#8892a8'); r(8, y + 5, 3, 3, '#fff'); r(8, y + 6, 2, 2, INK); r(7, y + 4, 4, 1, INK); r(14, y + 6, 5, 2, '#ffd45a');
      for (const x of [2, 15]) { r(x, 16, 5, 5, '#3a3a4e'); r(x + (f ? 1 : 2), 17, 2, 2, '#d6dbe6'); }
    }, INK);
    case 'baozi': return canvas(18, 18, r => { r(3, 7, 12, 7, '#fffaf0'); r(5, 5, 8, 2, '#fffaf0'); r(7, 3, 4, 2, '#fffaf0'); r(3, 13, 12, 2, '#e8d8c0'); for (const [x, h] of [[6, 4], [9, 5], [12, 4]]) r(x, 5, 1, h, '#dcc8ac'); r(8, 4, 2, 1, '#c98a55'); r(6, 10, 1, 2, INK); r(11, 10, 1, 2, INK); r(4, 11, 1, 1, '#ffb0a8'); r(13, 11, 1, 1, '#ffb0a8'); }, INK);
    case 'yoghurt': return canvas(18, 18, r => { r(5, 6, 8, 9, '#f2efe6'); r(4, 8, 10, 6, '#f2efe6'); r(4, 8, 2, 6, '#fff'); r(5, 4, 8, 2, '#4a78c8'); r(4, 5, 10, 1, '#8fb0e8'); r(6, 9, 6, 4, '#4a78c8'); r(7, 10, 1, 1, '#fff'); r(10, 10, 1, 1, '#fff'); r(10, 0, 1, 4, '#e8697a'); r(11, 0, 2, 1, '#e8697a'); }, INK);
    case 'tanghulu': return canvas(18, 18, r => { r(8, 1, 1, 16, '#c99a5b'); for (const y of [4, 9, 13]) { disc(r, 8, y, 2, '#e0303c'); r(7, y - 1, 1, 1, '#ffd0c8'); r(10, y + 1, 1, 1, '#a81f2c'); } }, INK);
    case 'haw': return canvas(18, 18, r => { disc(r, 8, 8, 3, '#e0303c'); r(6, 6, 2, 1, '#ffd0c8'); r(8, 4, 1, 2, '#7a9a4a'); }, INK);
    case 'postcardB': return canvas(18, 18, r => { r(2, 4, 14, 10, '#fdf7e6'); r(3, 5, 7, 8, '#a8d4e8'); r(3, 9, 7, 4, '#c3392f'); r(4, 7, 5, 1, '#f0b429'); r(3, 8, 7, 1, '#f0b429'); r(5, 6, 3, 1, '#f0b429'); r(6, 11, 1, 2, '#5a2028'); r(12, 5, 3, 3, '#c3392f'); r(11, 10, 4, 1, '#9aa'); r(11, 12, 4, 1, '#9aa'); }, INK);
    case 'jing': case 'jing2': return canvas(16, 16, r => { r(0, 0, 16, 16, '#6e0f1c'); r(1, 1, 14, 14, kind === 'jing2' ? '#f0484a' : '#d92b35'); r(1, 1, 14, 1, '#ff8a7a'); zh(r, '京', 2, 2, '#ffe27a'); });
    case 'palacelamp': return canvas(20, 48, r => { // six-sided palace lantern on a pole
      r(9, 26, 2, 22, '#6a3a34'); r(6, 45, 8, 3, '#6a3a34'); r(8, 0, 4, 2, '#e8b440'); r(3, 2, 14, 2, '#a8302a'); r(1, 4, 18, 2, '#c8403a'); r(4, 6, 12, 14, f ? '#ffd870' : '#8a8088'); r(4, 6, 1, 14, '#a8302a'); r(15, 6, 1, 14, '#a8302a'); r(8, 6, 1, 14, '#a8302a'); r(11, 6, 1, 14, '#a8302a'); if (f) { r(9, 9, 2, 6, '#fffbe0'); } r(2, 20, 16, 2, '#a8302a'); for (const x of [3, 9, 15]) r(x, 22, 2, 5, f ? '#ff5a48' : '#7a6a72');
    }, INK);
  }
  return undefined;
}

export function bjVisual(v: Visual) {
  const w = v.w * 16, h = (G - v.row) * 16, gold = v.kind === 'goldeave';
  return canvas(w + 4, h, r => {
    const post = gold ? '#dc9484' : '#c4b4a8', cap = gold ? '#b8a8a8' : '#b4a8a4';
    for (const x of gold ? [10, w - 14] : [9, w - 11]) { r(x, 12, gold ? 6 : 4, h - 12, post); if (gold) r(x, 12, 2, h - 12, '#eab0a0'); r(x - 1, h - 4, gold ? 8 : 6, 4, cap); }
    if (gold) for (let x = 16; x < w - 14; x += 7) r(x, 14, 4, 3, x % 2 ? '#9ac0b8' : '#a8b8d8'); // painted bracket ends, never a solid bar
    r(0, 0, w + 4, 12, INK); r(1, 0, w + 2, 2, gold ? '#fff2b8' : '#eef2f4'); r(1, 2, w + 2, 9, gold ? '#f0b030' : '#7f8a96');
    for (let x = 3; x < w + 2; x += 5) { r(x, 2, 1, 7, gold ? '#c07e18' : '#5c6672'); r(x + 1, 8, 3, 3, gold ? '#ffd45a' : '#a4aeb8'); r(x + 2, 9, 1, 1, gold ? '#a86a10' : '#5c6672'); }
  });
}
export function stone() { return canvas(16, 13, r => { r(0, 0, 16, 12, INK); r(0, 0, 16, 2, '#fff2d8'); r(1, 2, 14, 8, '#c4ae90'); r(1, 6, 14, 1, '#8f7a62'); r(5, 2, 1, 4, '#8f7a62'); r(11, 7, 1, 3, '#8f7a62'); for (const [x, y] of [[8, 2], [9, 3], [8, 4], [9, 5], [3, 7], [4, 8], [3, 9]]) r(x, y, 1, 1, '#5a4638'); r(4, 11, 2, 2, INK); r(10, 11, 3, 1, INK); }); }

const deck = (r: Rect, w: number, y = 0) => { r(0, y, w, 3, '#fff6dc'); r(0, y + 3, w, 2, INK); };
export function bjVehicle(kind: string, w: number): { c: HTMLCanvasElement; oy: number } | undefined {
  const legs = (r: Rect, y: number) => { for (const x of [10, w - 16]) { r(x, y, 5, 13, '#c04038'); r(x, y + 11, 6, 3, '#fff6dc'); r(x + 2, y - 2, 1, 6, '#ffd45a'); } }; // dancers underneath
  const scales = (r: Rect, y: number) => { r(0, y, w, 13, '#d8313a'); for (let i = 0; i < 2; i++) for (let x = i * 4; x < w; x += 8) { r(x, y + 1 + i * 5, 5, 3, '#f0605a'); r(x + 1, y + 3 + i * 5, 3, 1, '#ffd45a'); } for (let x = 0; x < w; x += 6) r(x, y + 12, 4, 3, '#ffd45a'); };
  if (kind === 'dragon') return { oy: 0, c: canvas(w, 34, r => { deck(r, w); scales(r, 5); legs(r, 20); }) };
  if (kind === 'dragontail') return { oy: 8, c: canvas(w, 42, r => { deck(r, w, 8); scales(r, 13); legs(r, 28); r(0, 4, 5, 6, '#ffd45a'); r(0, 0, 3, 5, '#5ab88a'); r(3, 2, 2, 3, '#5ab88a'); }) };
  if (kind === 'dragonhead') return { oy: 14, c: canvas(w, 52, r => {
    deck(r, w, 14); scales(r, 19); legs(r, 34); r(20, 19, 28, 18, '#e8453c'); r(24, 21, 9, 8, '#fff'); r(28, 23, 4, 5, INK); r(23, 19, 11, 2, '#ffd45a'); r(37, 29, 11, 3, '#ffd45a'); r(41, 25, 5, 3, '#ff8a6a'); r(34, 34, 14, 2, '#fff'); r(30, 37, 14, 3, '#ffd45a'); r(24, 40, 3, 5, '#fff6dc'); r(33, 40, 3, 6, '#fff6dc'); r(40, 40, 3, 4, '#fff6dc'); r(30, 6, 3, 8, '#ffd45a'); r(27, 2, 3, 6, '#ffd45a'); r(39, 6, 3, 8, '#ffd45a'); r(42, 2, 3, 6, '#ffd45a');
  }) };
  if (kind === 'lotus') return { oy: 6, c: canvas(w, 18, r => { r(w - 15, 0, 9, 6, '#f7a0bc'); r(w - 13, 0, 5, 3, '#ffd0de'); r(1, 6, w - 2, 2, '#e4f8b8'); r(0, 8, w, 5, '#4f9f5a'); r(0, 12, w, 1, INK); r(3, 13, w - 6, 2, '#3a7f4c'); for (let x = 6; x < w - 4; x += 9) r(x, 8, 1, 4, '#8fd07a'); }) };
  if (kind === 'lakeboat') return { oy: 0, c: canvas(w, 46, r => { // covered lake boat with a painted roof
    deck(r, w); r(2, 5, w - 4, 5, '#3f8a6a'); for (let x = 4; x < w - 4; x += 6) r(x, 8, 4, 3, '#ffd45a'); for (let x = 5; x < w - 6; x += Math.floor((w - 14) / 4)) r(x, 10, 3, 18, '#c8403a'); r(8, 11, w - 16, 8, '#fff0c4'); r(5, 20, w - 10, 2, '#c8403a'); for (let x = 10; x < w - 8; x += 7) r(x, 22, 2, 6, '#e8b0a0'); r(0, 28, w, 3, '#e8b440'); r(1, 31, w - 2, 7, '#a8403a'); r(5, 38, w - 10, 6, '#7a2c30');
  }) };
  if (kind === 'cablecar') return { oy: 34, c: canvas(w, 66, r => { r(w / 2 - 1, 0, 3, 34, '#7c8894'); r(w / 2 - 6, 0, 13, 3, '#7c8894'); deck(r, w, 34); r(2, 39, w - 4, 22, '#d8453c'); r(6, 42, w - 12, 10, '#bfe4ee'); for (let x = 18; x < w - 10; x += 14) r(x, 42, 2, 10, '#d8453c'); r(2, 55, w - 4, 2, '#ffd45a'); r(6, 61, w - 12, 3, '#8a2c30'); }) };
  if (kind === 'bjtrain') return { oy: 0, c: canvas(w, 32, r => {
    deck(r, w); r(1, 5, w - 2, 21, '#b4c2d4'); r(1, 5, w - 2, 2, '#2f5aa8'); r(1, 20, w - 2, 5, '#2f5aa8'); for (let x = 8; x < w - 14; x += 14) { r(x, 9, 11, 9, '#ffeec0'); r(x, 9, 11, 2, '#fff'); } for (let x = 32; x < w - 30; x += 42) { r(x, 8, 13, 17, '#c8d4e2'); r(x + 6, 8, 1, 17, '#7f8ca0'); r(x + 2, 10, 3, 7, '#ffeec0'); r(x + 8, 10, 3, 7, '#ffeec0'); } for (const x of [8, 20, w - 28, w - 16]) r(x, 26, 8, 6, '#2b2b3c');
  }) };
  return undefined;
}

/** Battlemented wall tower. */
function wallTower(r: Rect, x: number, base: number, w: number, h: number, a: string, b: string, win: string) {
  for (let i = 0; i < h; i++) { const k = (i / h) * w * 0.08; r(x - k, base - h + i, w + k * 2, 1, a); } for (let k = x - 1; k < x + w; k += 7) r(k, base - h - 5, 4, 5, a); r(x - 2, base - h, w + 4, 2, b);
  for (let k = 0.18; k < 0.9; k += 0.3) { r(x + w * k, base - h * 0.66, w * 0.14, h * 0.28, win); r(x + w * k + w * 0.03, base - h * 0.66 - 2, w * 0.08, 2, win); } for (let y = base - h + 10; y < base; y += 9) for (let k = x + (y % 2) * 5; k < x + w - 6; k += 13) r(k, y, 7, 1, b);
}
/** Red palace hall on a white terrace, one or two golden roofs. */
function hall(r: Rect, cx: number, base: number, w: number, h: number, wall: string, col: string, gold: string, dark: string, stone: string, tiers = 2) {
  r(cx - w / 2 - 8, base - 10, w + 16, 10, stone); for (let x = cx - w / 2 - 6; x < cx + w / 2 + 6; x += 6) r(x, base - 15, 2, 6, stone); r(cx - w / 2, base - 10 - h, w, h, wall); for (let k = 0; k <= 8; k++) r(cx - w / 2 + k * (w - 3) / 8, base - 10 - h, 3, h, col);
  for (let k = 0; k < 8; k++) r(cx - w / 2 + 5 + k * (w - 3) / 8, base - 8 - h * 0.7, w / 8 - 6, h * 0.62, dark); r(cx - w / 2, base - 12 - h, w, 4, '#7aa8a0'); roof(r, cx, base - h - 30, w + 22, 20, gold, dark); if (tiers > 1) { r(cx - w * 0.36, base - h - 40, w * 0.72, 9, wall); roof(r, cx, base - h - 60, w * 0.92, 21, gold, dark); }
}

export function bjDecor(key: string): HTMLCanvasElement | undefined {
  if (key.startsWith('gate')) { // courtyard gate and grey brick wall
    const k = +key[4];
    return canvas(100, 74, (r, g) => { r(0, 26, 100, 48, '#a4aab0'); for (let y = 32; y < 74; y += 6) { r(0, y, 100, 1, '#8c939c'); for (let x = (y % 4) * 3; x < 100; x += 13) r(x, y - 5, 1, 5, '#8c939c'); } for (let x = 0; x < 100; x += 6) r(x, 22, 4, 4, '#7f8a96'); r(28, 18, 44, 56, '#8c939c'); roof(r, 50, 5, 58, 14, '#7f8a96', '#66707c'); r(33, 26, 34, 48, '#c8463e'); r(49, 26, 2, 48, '#8f2c30'); for (const x of [45, 53]) r(x, 50, 2, 3, '#ffd45a'); r(36, 20, 28, 5, '#4f8a7c'); for (const x of [31, 66]) { r(x, 24, 4, 9, '#f0503c'); r(x, 23, 4, 1, '#ffd45a'); } if (k) { r(8, 38, 15, 15, '#e8e2d0'); r(10, 40, 11, 11, '#8fae9c'); r(15, 40, 1, 11, '#e8e2d0'); } else { r(78, 38, 15, 17, '#d8313a'); zh(r, '福', 80, 40, '#ffe27a'); } veil(r, g, 100, 74, '#f0ece478'); });
  }
  switch (key) {
    case 'locust': return canvas(62, 84, (r, g) => { r(27, 40, 7, 44, '#8a7868'); r(18, 44, 10, 3, '#8a7868'); r(34, 48, 9, 3, '#8a7868'); for (const [x, y, d, c] of [[30, 22, 18, '#d8b04a'], [13, 33, 12, '#c89c40'], [48, 32, 12, '#d8b04a'], [24, 15, 12, '#f0cc68'], [46, 25, 7, '#f0cc68']] as [number, number, number, string][]) disc(r, x, y, d, c); veil(r, g, 62, 84, '#f4eeda78'); });
    case 'cypress': return canvas(40, 78, (r, g) => { r(18, 54, 5, 24, '#8a7464'); for (let i = 0; i < 58; i++) { const k = 5 + Math.sin(i / 58 * Math.PI) * 13 + (i % 9) * 0.6; r(20 - k, 2 + i, k * 2, 1, i % 9 < 3 ? '#8fb08a' : '#6f9478'); } veil(r, g, 40, 78, '#f4ecdc78'); });
    case 'pine': return canvas(62, 62, (r, g) => { r(28, 20, 5, 42, '#94786a'); r(33, 32, 12, 2, '#94786a'); for (const [x, y, w] of [[8, 14, 44], [30, 28, 30], [2, 26, 24], [16, 4, 28]]) { r(x, y, w, 6, '#7fa070'); r(x + 3, y - 2, w - 8, 3, '#a0bc88'); r(x + 4, y + 6, w - 10, 2, '#6c8c64'); } veil(r, g, 62, 62, '#eef0e07c'); });
    case 'drumTower': return canvas(108, 118, (r, g) => { r(8, 62, 92, 56, '#c86a58'); r(8, 62, 92, 3, '#dcd4c8'); for (const x of [24, 47, 70]) { r(x, 88, 14, 30, '#8a5a58'); r(x + 2, 84, 10, 4, '#8a5a58'); } r(18, 38, 72, 24, '#b8493e'); for (let x = 20; x < 90; x += 9) { r(x, 38, 2, 24, '#dc8070'); r(x + 4, 44, 3, 13, '#f4d890'); } roof(r, 54, 24, 98, 15, '#7f8a96', '#66707c'); roof(r, 54, 6, 80, 16, '#7f8a96', '#66707c'); r(42, 41, 24, 14, '#2f4f86'); mid(r, '鼓楼', 54, 42, '#ffe27a'); veil(r, g, 108, 118, '#f0ece484'); });
    case 'subIn': case 'subOut': return canvas(48, 74, (r, g) => {
      r(4, 12, 40, 62, '#aab4c0'); r(2, 10, 44, 3, '#7f8a96'); r(7, 30, 34, 44, '#4a4d66'); for (let i = 0; i < 7; i++) r(9 + i * 2, 40 + i * 5, 32 - i * 2, 2, '#5d617c'); r(6, 14, 36, 14, '#2f5aa8');
      if (key === 'subIn') { mid(r, '地铁', 24, 15, '#fff'); r(20, 61, 8, 5, '#ffd23c'); for (let i = 0; i < 6; i++) r(18 + i, 66 + i, 12 - i * 2, 1, '#ffd23c'); } else { mid(r, '出口', 24, 15, '#ffd23c'); veil(r, g, 48, 74, '#f4e6d880'); }
    });
    case 'hall': return canvas(262, 150, (r, g) => { hall(r, 131, 150, 218, 50, '#c8493c', '#e07a66', '#f0b840', '#b87a2c', '#f4f0e4'); r(118, 72, 26, 14, '#2f4f86'); mid(r, '太和', 131, 73, '#ffe27a'); veil(r, g, 262, 150, '#fbeedc90'); });
    case 'beacon': return canvas(58, 54, (r, g) => { wallTower(r, 7, 54, 44, 42, '#cdbb9c', '#a8967c', '#7a6c62'); veil(r, g, 58, 54, '#eeeadc78'); });
    case 'watchtower': return canvas(120, 150, (r, g) => { wallTower(r, 14, 150, 92, 88, '#cdbb9c', '#a8967c', '#7a6c62'); r(30, 40, 60, 20, '#b8493e'); for (let x = 32; x < 88; x += 9) r(x, 40, 2, 20, '#dc8070'); roof(r, 60, 22, 84, 18, '#7f8a96', '#66707c'); r(45, 118, 28, 32, '#7a5a4c'); for (let i = 0; i < 6; i++) r(45 + i * 2, 118 - i, 28 - i * 4, 1, '#7a5a4c'); r(49, 122, 20, 28, '#ffe08a'); r(58, 122, 2, 28, '#7a5a4c'); r(44, 98, 30, 14, '#8a3c34'); mid(r, '长城', 59, 99, '#ffe27a'); veil(r, g, 120, 150, '#eeeadc48'); });
    case 'gulou': case 'qianmen': { const t = key === 'gulou' ? '鼓楼大街' : '前门'; return canvas(72, 18, r => { r(0, 0, 72, 18, '#f7f7f2'); r(2, 2, 68, 14, '#3f69b4'); mid(r, t, 36, 3, '#fff'); }); }
    case 'bench': return canvas(40, 14, r => { r(0, 5, 40, 3, '#aebac8'); r(4, 8, 3, 6, '#9eaaba'); r(33, 8, 3, 6, '#9eaaba'); });
    case 'exit': return canvas(76, 82, (r, g) => { r(26, 0, 44, 82, '#8b96a6'); for (let i = 0; i < 9; i++) r(26 + i * 4, 76 - i * 6, 44 - i * 4, 6, i % 2 ? '#9ca7b6' : '#929dac'); r(33, 4, 32, 15, '#2f5aa8'); mid(r, '出口', 49, 6, '#fff'); veil(r, g, 76, 82, '#e2e8ec70'); });
  }
  return undefined;
}

/** Ridge line drawn as solid colour below a sum of waves. */
const ridge = (x: number, a: number, k: number) => Math.sin(x / W * Math.PI * 2 * 2 + k) * a + Math.sin(x / W * Math.PI * 2 * 5 + k * 2) * a * 0.42 + Math.sin(x / W * Math.PI * 2 * 11 + k) * a * 0.16;
export function bjBackdrop(t: ZoneTheme): Layer[] {
  if (t === 'hutong') return [
    { key: 'bsk0', c: sky(['#5ca4dc', '#74b2e2', '#8cc0e6', '#a4ceea', '#bcdaec', '#d2e4ea', '#e8ece2', '#f6f0dc']), speed: 0, y: 0 },
    { key: 'bcl0', c: clouds('#ffffff', '#e0ecf4'), speed: 0.04, y: 0, drift: 3 },
    { key: 'bfa0', c: canvas(W, 180, (r, g) => { for (let x = 0; x < W; x++) { const h = 62 + ridge(x, 16, 1); r(x, 180 - h, 1, h, '#b4cce0'); } const q = rng(3); for (let x = 380; x < 620; x += 18) { const h = 60 + q() * 34; r(x, 180 - h, 15, h, '#c0d0de'); for (let y = 186 - h; y < 174; y += 6) for (let k = x + 3; k < x + 12; k += 4) r(k, y, 2, 3, '#dce8ee'); }
      for (let i = 0; i < 140; i++) { const u = i / 140, k = 9 - Math.sin(u * Math.PI) * 3 + u * 2; r(500 - k, 40 + i, k * 2, 1, i % 8 ? '#b0c4d6' : '#ccdae6'); } // flared supertall tower
      const x = 160; r(x - 20, 130, 40, 50, '#c8d8d4'); for (let i = 0; i < 26; i++) { const k = 8 + Math.sin(Math.min(1, i / 22) * Math.PI / 2) * 16; r(x - k, 96 + i, k * 2, 1, '#f4f6f4'); } for (let i = 0; i < 24; i++) r(x - 2 - i * 0.18, 72 + i, 4 + i * 0.36, 1, '#e6eaea'); r(x - 7, 70, 14, 2, '#d8c890'); r(x - 1, 63, 2, 7, '#d8c890'); // white dagoba
      veil(r, g, W, 180, '#e8f0f040'); }), speed: 0.1, y: 44 },
    { key: 'bmi0', c: canvas(W, 170, (r, g) => { const q = rng(15); // grey roofs behind roofs
      for (let row = 0; row < 3; row++) for (let x = -20 + row * 27, i = 0; x < W + 20; i++) { const w = 70 + Math.floor(q() * 26), y = 36 + row * 34 + q() * 10; r(x + 5, y + 16, w - 10, 100, ['#b8b4b0', '#c4bcb4', '#aeb0b2'][(i + row) % 3]); for (let k = x + 12; k < x + w - 16; k += 17) { r(k, y + 22, 11, 14, '#b8564a'); r(k + 1, y + 23, 9, 12, '#f0dcb0'); r(k + 5, y + 23, 1, 12, '#b8564a'); r(k + 1, y + 28, 9, 1, '#b8564a'); } roof(r, x + w / 2, y, w, 16, row % 2 ? '#8d98a4' : '#98a2ac', '#77828e'); if (i % 3 === 1) { r(x + 8, y + 18, 5, 7, '#f0604c'); r(x + w - 14, y + 18, 5, 7, '#f0604c'); } x += w + 6; }
      for (let x = 30; x < W; x += 116) { const y = 58 + q() * 60; for (const [a, b, d, c] of [[0, 0, 15, '#dcb450'], [13, 6, 10, '#c89c44'], [-12, 7, 9, '#dcb450'], [-3, -6, 9, '#f0d078']] as [number, number, number, string][]) disc(r, x + a, y + b, d, c); r(x - 1, y + 14, 3, 90, '#9a8472'); }
      const x = 610; r(x - 38, 44, 76, 30, '#b86456'); r(x - 30, 24, 60, 20, '#b8564a'); roof(r, x, 12, 84, 13, '#8d98a4', '#77828e'); roof(r, x, -4 + 4, 66, 11, '#8d98a4', '#77828e'); veil(r, g, W, 170, '#f4f0e6a4'); }), speed: 0.4, y: 54 },
  ];
  if (t === 'palace') return [
    { key: 'bsk1', c: sky(['#f0a878', '#f4b684', '#f8c492', '#fad0a2', '#fcdab2', '#fde4c4', '#feecd4', '#fff4e4']), speed: 0, y: 0 },
    { key: 'bcl1', c: clouds('#fff0dc', '#f4c4a4'), speed: 0.04, y: 2, drift: 2 },
    { key: 'bfa1', c: canvas(W, 180, (r, g) => { for (let x = 0; x < W; x++) { const h = 44 + ridge(x, 11, 3); r(x, 180 - h, 1, h, '#e8bca4'); } for (const o of [200, 600]) { for (let i = 0; i < 70; i++) { const k = 8 + i * 1.5; r(o - k, 104 + i, k * 2, 1, '#c8b08c'); } for (const [dx, y, w] of [[0, 84, 40], [-52, 120, 24], [52, 120, 24]]) { r(o + dx - w * 0.36, y + 6, w * 0.72, 16, '#cc7c64'); roof(r, o + dx, y, w, 9, '#e8b864', '#c4904c'); if (!dx) { roof(r, o, y - 11, w * 0.76, 10, '#e8b864', '#c4904c'); } } } veil(r, g, W, 180, '#fce0c448'); }), speed: 0.12, y: 44 },
    { key: 'bmi1', c: canvas(W, 200, (r, g) => { for (const o of [0, 400]) { r(o, 132, 400, 68, '#c85a48'); r(o, 128, 400, 6, '#e8b050'); for (let x = o; x < o + 400; x += 6) r(x, 132, 3, 4, '#b8823c'); r(o, 188, 400, 12, '#dcd0bc'); hall(r, o + 130, 176, 150, 36, '#c04c3e', '#dc7a64', '#ecb044', '#b87c34', '#f0e8d8'); for (const x of [262, 380]) { r(o + x - 17, 88, 34, 60, '#c85a48'); r(o + x - 14, 72, 28, 16, '#c04c3e'); roof(r, o + x, 60, 46, 12, '#ecb044', '#b87c34'); roof(r, o + x, 46, 34, 12, '#ecb044', '#b87c34'); } } veil(r, g, W, 200, '#fdeedca8'); }), speed: 0.38, y: 26 },
  ];
  if (t === 'greatwall') return [
    { key: 'bsk2', c: sky(['#6c9cc8', '#80acd2', '#96bcda', '#aecae0', '#c4d6e2', '#d8e0e0', '#eae8dc', '#f8eed8']), speed: 0, y: 0 },
    { key: 'bcl2', c: clouds('#f4f8fa', '#ccdae4'), speed: 0.05, y: 8, drift: 3 },
    { key: 'bfa2', c: canvas(W, 290, (r, g) => { for (const [a, k, h0, c] of [[24, 0, 176, '#a8c0d0'], [22, 2, 146, '#98b4b8']] as [number, number, number, string][]) for (let x = 0; x < W; x++) { const h = h0 + ridge(x, a, k); r(x, 290 - h, 1, h, c); } veil(r, g, W, 290, '#d8e4e848'); }), speed: 0.1, y: 8 },
    { key: 'bmi2', c: canvas(W, 280, (r, g) => { const top = (x: number) => 280 - (190 + ridge(x, 30, 4)), q = rng(8); for (let x = 0; x < W; x++) r(x, top(x), 1, 280, '#8fa878'); for (let i = 0; i < 900; i++) { const x = q() * W, y = top(x) + 6 + q() * 180; disc(r, Math.round(x), Math.round(y), 2 + Math.floor(q() * 3), ['#a4b884', '#7f9a6c', '#d0a458', '#c8844c', '#98b07c'][Math.floor(q() * 5)]); }
      for (let x = 0; x < W; x++) { const y = top(x) - 9; r(x, y, 1, 13, '#d4c4a4'); r(x, y + 5, 1, 1, '#b4a284'); if (x % 5 < 3) r(x, y - 3, 1, 3, '#d4c4a4'); } for (const x of [60, 210, 350, 520, 690]) wallTower(r, x, top(x + 12) + 8, 26, 34, '#ccba98', '#a8967c', '#7f7264'); veil(r, g, W, 280, '#e8ece09c'); }), speed: 0.3, y: 44 },
  ];
  return [{ key: 'bmt', c: canvas(400, H, (r, g) => { // pale marble, blue line bands broken by columns
    r(0, 0, 400, H, '#dce2e6'); for (let y = 0; y < H; y += 18) for (let x = 0; x < 400; x += 25) r(x, y, 24, 17, (x + y) % 3 ? '#eceff0' : '#e6eaec'); for (const x of [30, 230]) { disc(r, x + 16, 74, 11, '#3f69b4'); mid(r, '2', x + 17, 68, '#fff'); mid(r, '号线', x + 48, 68, '#3f5f94'); }
    for (const x of [130, 330]) for (let k = 0; k < 3; k++) roof(r, x + 26, 60 + k * 16, 40 + k * 10, 9, '#d4b478', '#b8945c'); // station mural of a gate tower
    for (let x = 96; x < 400; x += 100) { r(x, 0, 16, H, '#b8c8dc'); r(x, 0, 4, H, '#d0dcea'); r(x + 13, 0, 3, H, '#9cb0c8'); } g.fillStyle = '#eef0f080'; g.fillRect(0, 0, 400, H);
  }), speed: 0.5, y: 0 }];
}
