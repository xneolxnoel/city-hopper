import { canvas, disc, INK, Rect, rng, textW, zh } from './px';
import { G, Visual, ZoneTheme } from '../sim/types';
import { clouds, Layer, sky } from './backdrops';

/* London art. No transport logos or real brands.
   Rule for the whole game: only things you can stand on get a dark outline and a light top. */
const W = 800, H = 224;
type Ctx = CanvasRenderingContext2D;
const veil = (r: Rect, g: Ctx, w: number, h: number, c: string) => { g.globalCompositeOperation = 'source-atop'; r(0, 0, w, h, c); g.globalCompositeOperation = 'source-over'; };
const mid = (r: Rect, t: string, cx: number, y: number, c: string, s = 1) => zh(r, t, Math.round(cx - textW(t) * s / 2), y, c, false, s);
/** Triangle roof or spire: widens from 1px to `w` over `h` rows. */
const spire = (r: Rect, cx: number, y: number, w: number, h: number, c: string) => { for (let i = 0; i < h; i++) { const k = 1 + (w - 1) * i / h; r(cx - k / 2, y + i, k, 1, c); } };

export function ldSprite(kind: string, f = 0): HTMLCanvasElement | undefined {
  switch (kind) {
    case 'fox': return canvas(18, 17, r => {
      if (f === 2) { r(1, 12, 14, 3, '#e07a35'); r(2, 11, 6, 2, '#f49a52'); r(13, 12, 3, 3, '#fff'); r(3, 12, 1, 1, INK); return; }
      r(6, 8, 8, 5, '#e07a35'); r(7, 12, 6, 1, '#fff2e0'); r(2, 5, 8, 5, '#f08a40'); r(1, 8, 4, 2, '#fff2e0'); r(0, 8, 1, 1, INK); r(3, 3, 2, 2, '#e07a35'); r(8, 3, 2, 2, '#e07a35'); r(3, 3, 1, 1, '#5a3028'); r(9, 3, 1, 1, '#5a3028'); r(4, 6, 2, 2, '#fff'); r(4, 6, 1, 2, INK);
      const t = f ? 4 : 6; r(13, t + 2, 3, 5, '#e07a35'); r(14, t, 2, 3, '#fff2e0'); r(f ? 5 : 7, 13, 2, 3, '#5a3028'); r(f ? 12 : 10, 13, 2, 3, '#5a3028');
    }, INK);
    case 'raven': return canvas(24, 18, r => {
      if (f === 2) { r(3, 9, 18, 3, '#5a6288'); return; }
      r(6, 8, 12, 4, '#5a6288'); r(3, 6, 5, 5, '#6f78a2'); r(0, 8, 3, 2, '#3a3f58'); r(4, 7, 2, 2, '#ffe27a'); r(4, 7, 1, 2, INK); r(17, 9, 5, 2, '#474e72'); r(8, 11, 7, 1, '#8088b2');
      if (f === 0) { r(9, 2, 7, 6, '#6f78a2'); r(12, 0, 6, 3, '#474e72'); } else { r(9, 11, 7, 4, '#6f78a2'); r(12, 13, 6, 3, '#474e72'); }
    }, INK);
    case 'guard': return canvas(19, 18, r => { // bearskin hat; ducks right under it when stomped
      if (f >= 2) { const o = f === 3 ? 2 : 0; r(3, 4, 13, 12, '#454a66'); r(2, 7, 15, 7, '#454a66'); r(5, 3, 9, 1, '#454a66'); for (let i = 0; i < 4; i++) r(4 + i * 3 + o, 6 + (i % 2) * 4, 1, 3, '#6a7092'); r(4, 14, 11, 1, '#ffd45a'); return; }
      r(4, 1, 11, 7, '#454a66'); r(5, 0, 9, 1, '#454a66'); r(6, 2, 1, 3, '#6a7092'); r(11, 3, 1, 3, '#6a7092'); r(5, 7, 9, 3, '#f3bd8f'); r(6, 7, 2, 2, INK); r(11, 7, 2, 2, INK); r(5, 9, 9, 1, '#ffd45a');
      r(3, 10, 13, 5, '#d8313a'); r(9, 10, 1, 4, '#ffd45a'); r(3, 13, 13, 1, '#fff'); r(f ? 3 : 5, 15, 4, 2, '#2f3550'); r(f ? 12 : 10, 15, 4, 2, '#2f3550');
    }, INK);
    case 'teacart': return canvas(24, 22, r => {
      const flat = f === 2, y = flat ? 11 : 9;
      if (!flat) { r(5, 3, 8, 6, '#f7f9fb'); r(6, 2, 6, 1, '#5b8fd0'); r(8, 0, 2, 2, '#ffd45a'); r(3, 4, 2, 2, '#f7f9fb'); r(13, 4, 2, 1, '#f7f9fb'); r(14, 5, 1, 3, '#f7f9fb'); r(6, 5, 6, 2, '#5b8fd0'); r(17, 6, 4, 3, '#ffb0c0'); r(17, 5, 4, 1, '#fff'); }
      r(1, y, 21, 2, '#e0b070'); r(2, y + 2, 19, 15 - y, '#a8683c'); r(3, y + 2, 8, 4, '#fff'); r(4, y + 3, 2, 2, INK); r(8, y + 3, 2, 2, INK); r(3, y + 2, 3, 1, INK); r(13, y + 3, 6, 2, '#c98a55');
      for (const x of [3, 16]) { r(x, 17, 4, 4, '#3a3a4e'); r(x + (f ? 1 : 2), 18, 1, 1, '#d6dbe6'); }
    }, INK);
    case 'scone': return canvas(18, 18, r => { r(3, 10, 12, 5, '#d9934a'); r(4, 14, 10, 1, '#b8722e'); r(3, 8, 12, 2, '#fffdf4'); r(4, 7, 10, 2, '#e23c58'); r(5, 7, 2, 1, '#ff8a98'); r(4, 3, 10, 4, '#eeb468'); r(6, 2, 6, 1, '#eeb468'); r(6, 3, 4, 1, '#ffd9a0'); r(6, 12, 1, 1, INK); r(11, 12, 1, 1, INK); }, INK);
    case 'cuppa': return canvas(18, 18, r => { r(4, 6, 10, 7, '#fbfdff'); r(5, 7, 8, 2, '#c98a55'); r(4, 10, 10, 1, '#5b8fd0'); r(14, 7, 2, 1, '#fbfdff'); r(15, 8, 1, 3, '#fbfdff'); r(14, 11, 1, 1, '#fbfdff'); r(2, 14, 14, 2, '#dbe6f2'); r(5, 13, 8, 1, '#dbe6f2'); r(7, 2, 1, 2, '#fff'); r(10, 1, 1, 3, '#fff'); }, INK);
    case 'chips': return canvas(18, 18, r => { for (const [x, y] of [[4, 3], [7, 1], [10, 2], [12, 4], [6, 4], [9, 5]]) { r(x, y, 2, 7, '#ffcf4a'); r(x, y, 1, 7, '#ffe69a'); } r(3, 8, 12, 8, '#f6f2e8'); r(4, 15, 10, 1, '#cfc8b8'); r(3, 8, 12, 1, '#fff'); r(5, 10, 8, 1, '#b8bcc8'); r(5, 12, 6, 1, '#b8bcc8'); r(6, 14, 1, 1, INK); r(11, 14, 1, 1, INK); }, INK);
    case 'chip': return canvas(18, 18, r => { r(5, 7, 8, 3, '#ffcf4a'); r(5, 7, 8, 1, '#fff0b0'); r(12, 8, 1, 2, '#d99a2a'); }, INK);
    case 'postcardL': return canvas(18, 18, r => { r(2, 4, 14, 10, '#fdf7e6'); r(3, 5, 7, 8, '#a8d0e8'); r(5, 6, 3, 7, '#c89a5a'); r(6, 5, 1, 1, '#8a6a3a'); r(5, 8, 3, 2, '#fffbe8'); r(6, 8, 1, 1, INK); r(3, 12, 7, 1, '#5a86a8'); r(12, 5, 3, 3, '#c3392f'); r(11, 10, 4, 1, '#9aa'); r(11, 12, 4, 1, '#9aa'); }, INK);
    case 'crown': case 'crown2': return canvas(16, 16, r => { r(0, 0, 16, 16, '#6e0f1c'); r(1, 1, 14, 14, kind === 'crown2' ? '#f0484a' : '#d92b35'); r(1, 1, 14, 1, '#ff8a7a'); r(3, 10, 10, 3, '#ffd45a'); for (const x of [3, 7, 11]) { r(x, 5, 2, 5, '#ffd45a'); r(x, 4, 2, 1, '#fff6c8'); } r(4, 8, 8, 2, '#ffd45a'); r(4, 11, 1, 1, '#c3202b'); r(7, 11, 2, 1, '#3f7fb8'); r(11, 11, 1, 1, '#c3202b'); });
    case 'phone': return canvas(20, 48, r => { // phone box: dark glass, then lit once passed
      r(3, 4, 14, 2, f ? '#d8313a' : '#a85a62'); r(5, 2, 10, 2, f ? '#d8313a' : '#a85a62'); r(2, 6, 16, 42, f ? '#d8313a' : '#a85a62'); r(4, 8, 12, 4, '#fff6dc'); r(5, 9, 10, 2, f ? '#454a66' : '#8a8a98'); r(2, 45, 16, 3, f ? '#a81f2c' : '#855058');
      for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) r(4 + x * 4, 14 + y * 6, 3, 5, f ? '#ffe9a0' : '#7d8496');
    }, INK);
  }
  return undefined;
}

export function ldVisual(v: Visual) {
  const w = v.w * 16, h = (G - v.row) * 16;
  if (v.kind === 'walkway') return canvas(w + 4, 16, r => { // steel footway high on the bridge
    r(0, 0, w + 4, 11, INK); r(1, 0, w + 2, 2, '#ffffff'); r(1, 2, w + 2, 3, '#6fb4dc'); r(1, 5, w + 2, 5, '#3f82b4'); for (let x = 4; x < w; x += 8) { r(x, 5, 1, 5, '#cfe8f6'); for (let i = 0; i < 5; i++) r(x + 1 + i, 5 + i, 1, 1, '#a8d4ec'); }
  });
  const c = ['#2f8f6a', '#d9574a', '#3f7fb8'][v.col % 3]; // market awning on thin posts
  return canvas(w + 4, h, r => {
    for (const x of [6, w - 5]) { r(x, 14, 2, h - 14, '#b9aea6'); r(x - 2, h - 3, 6, 3, '#b9aea6'); }
    r(0, 0, w + 4, 11, INK); r(1, 0, w + 2, 2, '#fff6dc'); for (let i = 0; i * 8 < w + 2; i++) { const k = Math.min(8, w + 2 - i * 8); r(1 + i * 8, 2, k, 8, i % 2 ? '#fff6dc' : c); r(2 + i * 8, 11, Math.max(0, k - 2), 2, i % 2 ? '#e4d8bc' : c); }
  });
}

const deck = (r: Rect, w: number, y = 0) => { r(0, y, w, 3, '#fff6dc'); r(0, y + 3, w, 2, INK); };
export function ldVehicle(kind: string, w: number): { c: HTMLCanvasElement; oy: number } | undefined {
  const panes = (r: Rect, y: number, h: number, c: string, step = 12, from = 6, to = w - 6) => { for (let x = from; x + step - 3 <= to; x += step) { r(x, y, step - 3, h, c); r(x, y, step - 3, 2, '#ffffff'); } };
  const wheels = (r: Rect, xs: number[], y: number) => { for (const x of xs) { r(x, y, 11, 11, '#2b2b3c'); r(x + 3, y + 3, 5, 5, '#b8bfce'); } };
  if (kind === 'ddbus') return { oy: 0, c: canvas(w, 76, r => { // two decks of windows
    deck(r, w); r(1, 5, w - 2, 63, '#d42f36'); r(1, 5, w - 2, 2, '#f0605a'); panes(r, 10, 14, '#a8dfe6', 13, 5); r(1, 28, w - 2, 9, '#a81f2c'); r(1, 28, w - 2, 1, '#ffd45a'); mid(r, 'LONDON', w / 2, 27, '#fff6dc'); panes(r, 40, 14, '#a8dfe6', 13, 20); r(5, 40, 12, 27, '#cfeee8'); r(10, 40, 1, 27, '#a81f2c'); r(w - 3, 58, 2, 4, '#fff6dc'); wheels(r, [20, w - 25], 64);
  }) };
  if (kind === 'blackcab') return { oy: 0, c: canvas(w, 31, r => {
    r(6, 0, w - 12, 3, '#fff6dc'); r(6, 3, w - 12, 1, INK); r(7, 4, w - 14, 9, '#3d4260'); r(10, 5, 18, 7, '#a8dfe6'); r(32, 5, 18, 7, '#a8dfe6'); r(0, 12, w, 12, '#3d4260'); r(0, 12, w, 1, '#7a82aa'); r(0, 15, 3, 3, '#fff6dc'); r(w - 3, 15, 3, 3, '#ff6a5a'); mid(r, 'TAXI', w / 2, 12, '#ffb03c'); wheels(r, [6, w - 17], 20);
  }) };
  if (kind === 'riverboat') return { oy: 0, c: canvas(w, 40, r => {
    deck(r, w); r(3, 5, w - 6, 14, '#f7f9fb'); panes(r, 8, 8, '#5fa3c6', 11); r(0, 19, w, 3, '#d8313a'); r(0, 22, w, 11, '#2f4f86'); r(4, 33, w - 8, 5, '#223a66'); mid(r, 'THAMES', w / 2, 22, '#fff');
  }) };
  if (kind === 'horse') return { oy: 22, c: canvas(w, 46, r => { // carousel seat under a painted horse's rail
    r(w / 2 - 1, 0, 2, 22, '#e0b04a'); r(w / 2 - 4, 0, 8, 2, '#e0b04a'); deck(r, w, 22); r(1, 27, w - 2, 7, '#e88aa8'); for (let x = 2; x < w - 4; x += 8) { r(x, 34, 6, 3, '#ffd45a'); r(x + 2, 37, 2, 2, '#ffd45a'); } r(1, 27, w - 2, 1, '#ffc4d4');
  }) };
  if (kind === 'capsule') return { oy: 0, c: canvas(w, 30, r => { // glass pod with a flat roof to stand on
    deck(r, w); r(1, 5, w - 2, 17, '#a8dcec'); r(3, 22, w - 6, 3, '#a8dcec'); r(0, 9, 1, 10, INK); r(w - 1, 9, 1, 10, INK); r(3, 7, w - 20, 3, '#e8fbff'); for (const x of [12, 24, 36]) r(x, 5, 1, 19, '#5f9cb8'); for (const x of [8, 18, 30]) { r(x, 12, 3, 3, '#5a5478'); r(x - 1, 15, 5, 5, ['#d8566a', '#4a86b8', '#e0a03c'][x % 3]); } r(2, 20, w - 4, 2, '#e8eef4'); r(4, 24, w - 8, 3, '#7f90a8');
  }) };
  if (kind === 'lift') return { oy: 18, c: canvas(w, 34, r => { r(4, 0, 1, 18, '#8a93b0'); r(w - 5, 0, 1, 18, '#8a93b0'); deck(r, w, 18); r(1, 23, w - 2, 8, '#8a6a9a'); for (let x = 3; x < w - 5; x += 9) r(x, 25, 6, 4, '#b498c4'); }) };
  if (kind === 'bascule') return { oy: 0, c: canvas(w, 30, r => { // half of the opening roadway
    deck(r, w); r(1, 5, w - 2, 6, '#4f9ac8'); r(1, 5, w - 2, 1, '#a8dcf4'); for (let x = 4; x < w - 6; x += 10) { r(x, 7, 5, 2, '#fff6dc'); } r(3, 11, w - 6, 5, '#356f9c'); r(10, 16, w - 20, 5, '#2b5a82'); r(20, 21, w - 40, 5, '#2b5a82'); for (let x = 8; x < w - 8; x += 9) r(x, 11, 2, 5, '#8cc4e4');
  }) };
  if (kind === 'tubetrain') return { oy: 0, c: canvas(w, 32, r => { // small round-shouldered tube car
    deck(r, w); r(1, 5, w - 2, 20, '#e4e9ef'); r(1, 5, w - 2, 3, '#d8313a'); r(1, 19, w - 2, 6, '#3a5a9c'); panes(r, 9, 8, '#ffeec0', 12, 16, w - 14); r(3, 9, 9, 10, '#d8313a'); r(5, 10, 5, 5, '#a8dfe6'); r(w - 12, 9, 9, 10, '#d8313a'); r(w - 10, 10, 5, 5, '#a8dfe6'); for (const x of [8, 20, w - 28, w - 16]) r(x, 25, 8, 7, '#2b2b3c');
  }) };
  return undefined;
}

/** Clock tower: `s` 1 is 170px tall. */
function bigBen(r: Rect, cx: number, base: number, s: number, a: string, b: string, face: string, gold: string) {
  const w = 30 * s, y = (n: number) => base - n * s; r(cx - w / 2, y(112), w, 112 * s, a); for (let k = 3; k < w - 2; k += 4) r(cx - w / 2 + k, y(108), 1, 106 * s, b); for (let n = 14; n < 108; n += 16) r(cx - w / 2, y(n), w, 1, b);
  r(cx - w / 2 - 2 * s, y(140), w + 4 * s, 28 * s, a); r(cx - w / 2 - 2 * s, y(140), w + 4 * s, 2 * s, gold); r(cx - w / 2 - 2 * s, y(114), w + 4 * s, 2 * s, gold); disc(r, Math.round(cx), Math.round(y(127)), Math.round(10 * s), gold); disc(r, Math.round(cx), Math.round(y(127)), Math.round(8 * s), face); r(cx, y(134), 1, 7 * s, '#4a4a60'); r(cx, y(127), 5 * s, 1, '#4a4a60');
  for (let i = 0; i < 12 * s; i++) r(cx - w / 2 + i * 0.6, y(140) - i, w - i * 1.2, 1, b); r(cx - 8 * s, y(158), 16 * s, 7 * s, a); spire(r, cx, y(178), 16 * s, 20 * s, b); r(cx, y(184), 1, 7 * s, gold);
}
/** One of the two stone towers of Tower Bridge. */
function bridgeTower(r: Rect, x: number, base: number, w: number, h: number, a: string, b: string, win: string) {
  r(x, base - h, w, h, a); for (const k of [x - 2, x + w - 5]) { r(k, base - h - 6, 7, h + 6, b); spire(r, k + 3.5, base - h - 22, 7, 16, b); } spire(r, x + w / 2, base - h - 34, w - 10, 34, b); r(x + w / 2, base - h - 40, 1, 8, b);
  for (let y = base - h + 8; y < base - 44; y += 22) for (const k of [0.3, 0.5, 0.7]) { r(x + w * k - 3, y, 6, 12, win); r(x + w * k, y, 1, 12, a); } for (let y = base - h + 26; y < base - 30; y += 22) r(x + 5, y, w - 10, 1, b);
  const aw = w * 0.5; r(x + w / 2 - aw / 2, base - 28, aw, 28, win); for (let i = 0; i < aw / 2; i++) r(x + w / 2 - aw / 2 + i, base - 28 - i * 0.8, aw - i * 2, 1, win);
}
/** Observation wheel seen from afar. */
function eye(r: Rect, cx: number, cy: number, rad: number, c: string, pod: string) {
  for (let i = 0; i < 360; i += 1) { const a = i * Math.PI / 180; r(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 1, 1, c); r(cx + Math.cos(a) * (rad - 3), cy + Math.sin(a) * (rad - 3), 1, 1, c); }
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; for (let k = 3; k < rad; k += 2) r(cx + Math.cos(a) * k, cy + Math.sin(a) * k, 1, 1, c); r(cx + Math.cos(a) * (rad + 3) - 1, cy + Math.sin(a) * (rad + 3) - 1, 3, 3, pod); } disc(r, cx, cy, 3, pod);
}

export function ldDecor(key: string): HTMLCanvasElement | undefined {
  if (key.startsWith('ring')) { // pale spokes behind a turning wheel; scenery only
    const rad = +key.slice(4), n = rad * 2 + 16, c = n / 2;
    return canvas(n, n, (r, g) => { for (let i = 0; i < 720; i++) { const a = i * Math.PI / 360; r(c + Math.cos(a) * rad, c + Math.sin(a) * rad, 2, 2, '#f4f6f8'); r(c + Math.cos(a) * (rad - 7), c + Math.sin(a) * (rad - 7), 1, 1, '#dfe6ec'); } for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; for (let k = 6; k < rad; k += 1.4) r(c + Math.cos(a) * k, c + Math.sin(a) * k, 1, 1, '#e6ecf0'); } disc(r, c, c, 6, '#f4f6f8'); disc(r, c, c, 3, '#d4dce4'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000000b8'; g.fillRect(0, 0, n, n); });
  }
  if (key.startsWith('terrace')) { // pastel houses with white window frames
    const cs = [['#f4b8c0', '#a8d8d0', '#fbe0a0'], ['#b8cdf0', '#fbd0a8', '#d0e4b0']][+key[7]];
    return canvas(96, 104, (r, g) => { cs.forEach((c, i) => { const x = i * 32; r(x, 6, 32, 98, c); r(x, 4, 32, 4, '#fff'); r(x + 8, 0, 5, 5, '#c89a88'); r(x + 31, 8, 1, 96, '#d8d0cc'); for (const y of [16, 44]) for (const k of [5, 19]) { r(x + k - 1, y - 1, 10, 18, '#fff'); r(x + k, y, 8, 16, '#8fb0c0'); r(x + k + 4, y, 1, 16, '#fff'); r(x + k, y + 8, 8, 1, '#fff'); } r(x + 18, 74, 11, 30, '#fff'); r(x + 19, 76, 9, 28, ['#3f7fb8', '#c8434a', '#3f8a6a'][i]); r(x + 26, 90, 1, 2, '#ffd45a'); r(x + 4, 74, 10, 16, '#fff'); r(x + 5, 75, 8, 14, '#8fb0c0'); r(x + 4, 91, 10, 3, '#6aa86a'); r(x + 5, 89, 2, 2, '#e8697a'); r(x + 10, 89, 2, 2, '#ffd45a'); }); veil(r, g, 96, 104, '#fbf4ec58'); });
  }
  if (key.startsWith('stall')) return canvas(84, 54, (r, g) => { for (const x of [4, 78]) r(x, 12, 2, 42, '#a89080'); for (let i = 0; i < 10; i++) r(2 + i * 8, 6, 8, 11, i % 2 ? '#fff' : '#e07a8a'); r(4, 34, 76, 20, '#b8916c'); for (let i = 0; i < 12; i++) disc(r, 10 + i * 6, 31, 2, ['#e8695a', '#ffc84a', '#8fc65a', '#e89a4a'][i % 4]); r(18, 38, 48, 13, '#fff6dc'); mid(r, 'MARKET', 42, 39, '#a8433a'); veil(r, g, 84, 54, '#fbf4ec70'); });
  switch (key) {
    case 'postbox': return canvas(16, 30, (r, g) => { r(2, 2, 12, 28, '#d8313a'); r(1, 1, 14, 4, '#b8252e'); r(4, 9, 8, 2, '#5a2028'); r(5, 13, 6, 5, '#fff6dc'); r(1, 27, 14, 3, '#5a4a54'); veil(r, g, 16, 30, '#fbf4ec60'); });
    case 'plane': return canvas(62, 80, (r, g) => { r(28, 38, 6, 42, '#9a8a78'); r(29, 46, 3, 6, '#c4b89c'); r(30, 62, 3, 6, '#c4b89c'); r(20, 44, 9, 3, '#9a8a78'); for (const [x, y, d, c] of [[30, 22, 18, '#7fae5c'], [14, 32, 12, '#6f9f54'], [48, 31, 12, '#7fae5c'], [25, 15, 12, '#a0c878'], [46, 25, 7, '#a0c878']] as [number, number, number, string][]) disc(r, x, y, d, c); veil(r, g, 62, 80, '#eef2e080'); });
    case 'lamp': return canvas(18, 60, (r, g) => { r(8, 16, 2, 44, '#6a7488'); r(5, 54, 8, 6, '#6a7488'); r(4, 4, 10, 12, '#fff0b0'); r(3, 2, 12, 2, '#6a7488'); r(6, 0, 6, 2, '#6a7488'); r(4, 16, 10, 1, '#6a7488'); veil(r, g, 18, 60, '#eaeef270'); });
    case 'tubeIn': case 'tubeOut': return canvas(48, 74, (r, g) => {
      r(2, 12, 44, 62, '#a84a42'); r(2, 10, 44, 3, '#e8d8c0'); r(7, 30, 34, 44, '#4a4d66'); for (let i = 0; i < 7; i++) r(9 + i * 2, 40 + i * 5, 32 - i * 2, 2, '#5d617c'); r(4, 15, 40, 13, '#2f4f96');
      if (key === 'tubeIn') { mid(r, 'TUBE', 24, 15, '#fff'); r(20, 61, 8, 5, '#ffd23c'); for (let i = 0; i < 6; i++) r(18 + i, 66 + i, 12 - i * 2, 1, '#ffd23c'); } else { mid(r, 'EXIT', 24, 15, '#ffd23c'); veil(r, g, 48, 74, '#e6eaf078'); }
    });
    case 'bigBen': return canvas(64, 186, (r, g) => { bigBen(r, 32, 186, 1, '#d8c08c', '#b89c68', '#fffbe8', '#e8c050'); r(22, 160, 20, 26, '#8a7450'); r(25, 164, 14, 22, '#5f5240'); veil(r, g, 64, 186, '#e8ecf278'); });
    case 'eyelegs': return canvas(150, 160, (r, g) => { for (let i = 0; i < 152; i++) { r(75 - i * 0.42, 8 + i, 4, 1, '#eef2f6'); r(73 + i * 0.42, 8 + i, 4, 1, '#eef2f6'); } g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000000a0'; g.fillRect(0, 0, 150, 160); });
    case 'bridgeTower': return canvas(72, 178, (r, g) => { bridgeTower(r, 12, 178, 48, 128, '#d8c4b4', '#b8a298', '#8fa8c0'); veil(r, g, 72, 178, '#f4d8cc80'); });
    case 'keep': return canvas(84, 74, (r, g) => { r(4, 14, 76, 60, '#dccfc4'); for (let x = 4; x < 80; x += 9) r(x, 9, 5, 5, '#dccfc4'); for (const x of [0, 72]) { r(x, 4, 12, 70, '#ccbcb2'); for (let i = 0; i < 8; i++) r(x + 6 - i * 0.8, i - 4, 1 + i * 1.6, 1, '#a89aa8'); } for (const y of [24, 46]) for (const x of [22, 40, 58]) r(x, y, 5, 11, '#96899a'); r(34, 56, 16, 18, '#96899a'); veil(r, g, 84, 74, '#f0d0c488'); });
    case 'shard': return canvas(110, 206, (r, g) => { // tapering glass tower with a split tip
      for (let i = 0; i < 204; i++) { const k = 3 + i * 0.4; r(55 - k / 2 * 1.1, 2 + i, k * 1.1, 1, i % 7 === 0 ? '#c8dcea' : '#9fbcd2'); r(55 + k * 0.12, 2 + i, k * 0.42, 1, i % 7 === 0 ? '#dcebf4' : '#b8d2e2'); if (i < 12) r(55, 2 + i, 1, 1, '#f0c4b4'); } for (let y = 40; y < 180; y += 14) r(55 - y * 0.12, y, 4, 3, '#ffe6a8'); r(42, 182, 26, 24, '#5f7690'); r(46, 186, 18, 20, '#ffe6a0'); r(54, 186, 2, 20, '#5f7690'); veil(r, g, 110, 206, '#f4c8bc38');
    });
    case 'nottingGate': case 'westminsterSt': { const t = key === 'nottingGate' ? 'NOTTING HILL' : 'WESTMINSTER'; return canvas(98, 20, r => { r(0, 0, 98, 20, '#f7f7f0'); r(2, 2, 94, 16, '#4a6cae'); mid(r, t, 49, 4, '#fff'); }); }
    case 'bench': return canvas(40, 14, r => { r(0, 5, 40, 3, '#c4b8a4'); r(4, 8, 3, 6, '#b0a490'); r(33, 8, 3, 6, '#b0a490'); });
    case 'exit': return canvas(54, 62, (r, g) => { r(4, 0, 46, 62, '#8f94a4'); for (let i = 0; i < 7; i++) r(4 + i * 4, 56 - i * 6, 46 - i * 4, 6, i % 2 ? '#a4a9b8' : '#999eae'); r(9, 3, 36, 14, '#2f4f96'); mid(r, 'EXIT', 27, 4, '#fff'); veil(r, g, 54, 62, '#e8e4d868'); });
  }
  return undefined;
}

export function ldBackdrop(t: ZoneTheme): Layer[] {
  if (t === 'notting') return [
    { key: 'lsk0', c: sky(['#7cb8e0', '#92c4e6', '#a8d0ea', '#bcdaee', '#d0e4ee', '#e2ecec', '#f2f2e6', '#faf4e4']), speed: 0, y: 0 },
    { key: 'lcl0', c: clouds('#ffffff', '#e4eef4'), speed: 0.05, y: 2, drift: 4 },
    { key: 'lfa0', c: canvas(W, 180, (r, g) => { const q = rng(12); for (let x = 0; x < W;) { const w = 24 + q() * 22, h = 54 + q() * 40; r(x, 180 - h, w - 1, h, q() > 0.5 ? '#c8d4dc' : '#d6dcdc'); for (let k = 0; k < 3; k++) r(x + 4 + k * 7, 176 - h, 4, 5, '#c0b4b4'); for (let y = 190 - h; y < 174; y += 10) for (let k = x + 4; k < x + w - 6; k += 8) r(k, y, 4, 6, '#e6eef0'); x += w; } for (const x of [210, 610]) { r(x, 60, 18, 120, '#c4ccd4'); r(x + 3, 50, 12, 10, '#c4ccd4'); spire(r, x + 9, 6, 16, 46, '#b4c0ca'); } veil(r, g, W, 180, '#eef4f450'); }), speed: 0.12, y: 44 },
    { key: 'lmi0', c: canvas(W, 200, (r, g) => { // crescent of painted houses
      const q = rng(31), cs = ['#f2a8b4', '#9cd0c8', '#f8d88c', '#a8c0ec', '#f8c096', '#c4dca0', '#d4b4e0', '#fff4e4'];
      for (let x = 0, i = 0; x < W; i++) { const w = Math.min(40, W - x), h = 118 + (i % 5 === 2 ? 14 : 0) + q() * 6, y = 200 - h, c = cs[(i * 3) % 8]; r(x, y, w, h, c); r(x, y - 3, w, 5, '#fff'); r(x + 6, y - 11, 7, 8, '#c49484'); r(x + 7, y - 14, 2, 3, '#a87868'); r(x + 10, y - 14, 2, 3, '#a87868'); r(x + w - 1, y, 1, h, '#c8bcb8');
        for (const yy of [y + 12, y + 44, y + 76]) for (const k of [6, 23]) { r(x + k - 1, yy - 1, 13, 23, '#fff'); r(x + k, yy, 11, 21, '#93b4c4'); r(x + k + 5, yy, 1, 21, '#fff'); r(x + k, yy + 10, 11, 1, '#fff'); if (yy > y + 60) { r(x + k, yy + 21, 11, 3, '#7ab07a'); r(x + k + 2, yy + 20, 2, 2, '#f07a90'); } } x += w; }
      for (let x = 0; x < W; x++) { const y = 62 + Math.sin(((x % 100) / 100) * Math.PI) * 14; r(x, y, 1, 1, '#c8a8a0'); if (x % 9 === 0) for (let k = 0; k < 5; k++) r(x - 2 + k / 2, y + 1 + k, 5 - k, 1, ['#e8697a', '#5b9ad0', '#ffc84a', '#6ab88a'][Math.floor(x / 9) % 4]); } // bunting
      veil(r, g, W, 200, '#fbf6f0a4');
    }), speed: 0.4, y: 24 },
  ];
  if (t === 'westminster') return [
    { key: 'lsk1', c: sky(['#8ea6c4', '#9eb4ce', '#aec0d6', '#bfccdc', '#ced8e2', '#dde2e4', '#ece8e0', '#f6ecd8']), speed: 0, y: 0 },
    { key: 'lcl1', c: clouds('#e8edf2', '#bcc8d8'), speed: 0.06, y: -4, drift: 5 }, { key: 'lcl1b', c: clouds('#dbe3ec', '#b0bed0'), speed: 0.09, y: 34, drift: 7 },
    { key: 'lfa1', c: canvas(W, 200, (r, g) => { const q = rng(22); for (let x = 0; x < W; x += 19) { const h = 26 + q() * 34; r(x, 170 - h, 18, h, q() > 0.5 ? '#a8b6c8' : '#b4c0ce'); } eye(r, 640, 92, 66, '#c4d0dc', '#dce6ee'); for (let i = 0; i < 80; i++) { r(640 - i * 0.4, 92 + i, 2, 1, '#c4d0dc'); r(640 + i * 0.4, 92 + i, 2, 1, '#c4d0dc'); }
      const x = 180; r(x - 24, 126, 48, 44, '#b0bccc'); for (let i = 0; i < 22; i++) { const k = Math.sqrt(1 - ((22 - i) / 22) ** 2) * 20; r(x - k, 104 + i, k * 2, 1, '#bcc8d6'); } r(x - 4, 94, 8, 10, '#bcc8d6'); r(x, 84, 1, 10, '#bcc8d6'); // cathedral dome
      r(0, 168, W, 32, '#a0b4c4'); veil(r, g, W, 200, '#dce4ec40'); }), speed: 0.12, y: 26 },
    { key: 'lmi1', c: canvas(W, 210, (r, g) => { const q = rng(44);
      for (const o of [0, 400]) { r(o + 60, 116, 330, 94, '#cdb68a'); for (let x = o + 64; x < o + 388; x += 12) { r(x, 126, 6, 24, '#96a2ac'); r(x, 160, 6, 24, '#96a2ac'); r(x + 9, 108, 2, 100, '#b89e70'); spire(r, x + 10, 98, 4, 10, '#b89e70'); } for (let x = o + 60; x < o + 390; x += 6) r(x, 113, 3, 3, '#cdb68a');
        bigBen(r, o + 40, 210, 1.05, '#cdb68a', '#a88e60', '#fffbe8', '#dcb850'); r(o + 330, 44, 44, 166, '#c4ac80'); for (let y = 54; y < 200; y += 26) for (const k of [8, 20, 32]) r(o + 330 + k - 2, y, 6, 16, '#96a2ac'); for (const k of [328, 370]) { r(o + k, 34, 6, 176, '#b89e70'); spire(r, o + k + 3, 22, 6, 12, '#b89e70'); } r(o + 351, 8, 1, 36, '#96a2ac'); r(o + 352, 10, 10, 6, '#d08a90'); }
      for (let x = 14; x < W; x += 92) { const y = 176 + q() * 10; disc(r, x, y, 15, '#8fae78'); disc(r, x + 14, y + 5, 11, '#9cba84'); disc(r, x - 4, y - 5, 8, '#b0ca98'); } veil(r, g, W, 210, '#e6eaeea8'); }), speed: 0.4, y: 14 },
  ];
  if (t === 'thames') return [
    { key: 'lsk2', c: canvas(400, H, (r, g) => { g.drawImage(sky(['#4c5c9c', '#6a6cac', '#8c7cb4', '#b08cb4', '#d49cac', '#f0b09c', '#fcc890', '#fee0a8']), 0, 0); disc(r, 290, 148, 17, '#fff2c4'); }), speed: 0, y: 0 },
    { key: 'lcl2', c: clouds('#f4c0b4', '#b890b8'), speed: 0.05, y: 10, drift: 2 },
    { key: 'lfa2', c: canvas(W, 280, (r, g) => { const q = rng(66), far = '#9a86b4', far2 = '#a890b8';
      for (let x = 0; x < W; x += 17) { const h = 26 + q() * 44; r(x, 172 - h, 16, h, q() > 0.5 ? far : far2); for (let y = 178 - h; y < 168; y += 6) for (let k = x + 3; k < x + 13; k += 4) if (q() > 0.65) r(k, y, 2, 2, '#fbd8a8'); }
      for (let i = 0; i < 150; i++) { const k = 1 + i * 0.26; r(130 - k / 2, 22 + i, k, 1, i % 9 ? '#a494c0' : '#c4b0d0'); } // the Shard
      for (let i = 0; i < 100; i++) { const k = 15 * Math.sin(Math.min(1, (i + 4) / 70) * Math.PI / 2) - (i > 70 ? (i - 70) * 0.1 : 0); r(520 - k, 72 + i, k * 2, 1, (i + Math.floor(i / 4)) % 8 < 2 ? '#c4b0d0' : '#a08cb8'); } // egg-shaped tower
      for (let i = 0; i < 110; i++) { const k = 15 + Math.sin(i / 110 * Math.PI) * 2 - i * 0.06; r(600 - k, 62 + i, k * 2, 1, i % 5 ? '#a48eb8' : '#b8a0c4'); } for (let i = 0; i < 96; i++) r(464, 76 + i, 6 + i * 0.28, 1, i % 8 ? '#9a86b4' : '#b8a0c4');
      r(0, 170, W, 110, '#b88eac'); for (let i = 0; i < 170; i++) r(q() * W, 174 + q() * 100, 5 + q() * 14, 1, q() > 0.5 ? '#f8cca8' : '#a07ea4'); veil(r, g, W, 280, '#f0bcb838'); }), speed: 0.1, y: 0 },
    { key: 'lmi2', c: canvas(W, 190, (r, g) => { const a = '#a88ca0', b = '#96799a', w = '#d8b0b4'; for (const o of [150, 550]) { bridgeTower(r, o, 190, 34, 118, a, b, w); bridgeTower(r, o + 92, 190, 34, 118, a, b, w); for (const y of [84, 92]) r(o + 34, y, 58, 2, '#a8a4c8'); for (let k = 0; k < 58; k += 6) r(o + 34 + k, 84, 1, 9, '#a8a4c8'); for (let k = 0; k < 110; k++) { const d = k / 110, y = 96 + 62 * (1 - (1 - d) ** 2); for (const x of [o - k, o + 126 + k]) { r(x, y, 1, 2, '#a8a4c8'); if (k % 8 === 0) r(x, y, 1, 172 - y, '#b4aed0'); } } } veil(r, g, W, 190, '#f0c0b478'); }), speed: 0.3, y: 98 },
  ];
  return [{ key: 'lmt', c: canvas(400, H, (r, g) => { // cast-iron tunnel rings and cream tiles
    r(0, 0, 400, H, '#d8d4c8'); for (let y = 0; y < H; y += 7) for (let x = -7; x < 400; x += 14) r(x + (y % 14 ? 7 : 0), y, 13, 6, '#efeadc'); for (let x = 0; x < 400; x += 50) { r(x, 0, 7, H, '#c9c0ae'); r(x, 0, 2, H, '#ddd6c6'); for (let y = 6; y < H; y += 14) r(x + 3, y, 2, 2, '#aaa08e'); }
    for (const x of [28, 128, 228, 328]) for (let k = 0; k < 3; k++) { r(x, 60 + k * 16, 13, 13, '#d8a848'); r(x + 2, 62 + k * 16, 9, 9, '#f0dca0'); } g.fillStyle = '#ece8dc78'; g.fillRect(0, 0, 400, H);
  }), speed: 0.5, y: 0 }];
}
