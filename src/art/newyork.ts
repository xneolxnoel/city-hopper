import { canvas, disc, INK, Rect, rng, textW, zh } from './px';
import { G, Visual, ZoneTheme } from '../sim/types';
import { clouds, Layer, sky } from './backdrops';

/* New York art. Signs are generic trades and place names; no real brands or transit logos.
   Rule for the whole game: only things you can stand on get a dark outline and a light top. */
const W = 800, H = 224;
const veil = (r: Rect, g: CanvasRenderingContext2D, w: number, h: number, c: string) => { g.globalCompositeOperation = 'source-atop'; r(0, 0, w, h, c); g.globalCompositeOperation = 'source-over'; };
const mid = (r: Rect, t: string, cx: number, y: number, c: string, s = 1) => zh(r, t, Math.round(cx - textW(t) * s / 2), y, c, false, s);
/** Round line marker with a number in it. */
const bullet = (r: Rect, n: string, x: number, y: number, c = '#c8323a') => { disc(r, x, y, 6, c); zh(r, n, x - 2, y - 6, '#fff'); };

export function nySprite(kind: string, f = 0): HTMLCanvasElement | undefined {
  switch (kind) {
    case 'rat': return canvas(18, 17, r => {
      if (f === 2) { r(2, 12, 13, 3, '#8a7f8c'); r(4, 11, 5, 2, '#a99dab'); r(15, 13, 2, 1, '#f0a0a8'); return; }
      r(6, 7, 9, 7, '#8a7f8c'); r(8, 6, 5, 1, '#8a7f8c'); r(7, 11, 6, 3, '#c9bec9'); r(2, 7, 6, 5, '#a99dab'); r(1, 9, 2, 2, '#f0a0a8'); r(4, 3, 3, 4, '#a99dab'); r(5, 4, 1, 2, '#f0a0a8'); r(8, 4, 2, 3, '#7a6f7c');
      r(3, 8, 2, 2, '#fff'); r(3, 8, 1, 2, INK); r(3, 11, 1, 1, '#fff'); r(15, f ? 8 : 11, 1, 3, '#f0a0a8'); r(16, f ? 5 : 8, 1, 4, '#f0a0a8');
      r(f ? 4 : 6, 14, 3, 2, '#f0a0a8'); r(f ? 12 : 10, 14, 3, 2, '#f0a0a8');
    }, INK);
    case 'gull': return canvas(24, 18, r => {
      if (f === 2) { r(3, 9, 18, 3, '#eef2f6'); return; }
      r(6, 8, 12, 4, '#f7f9fb'); r(3, 6, 5, 5, '#ffffff'); r(0, 8, 3, 2, '#f0a03c'); r(4, 7, 1, 2, INK); r(17, 9, 5, 2, '#dfe6ec'); r(8, 11, 8, 1, '#cfd8e0');
      if (f === 0) { r(9, 2, 7, 6, '#a9b6c4'); r(12, 0, 6, 3, '#59657a'); } else { r(9, 11, 7, 4, '#a9b6c4'); r(12, 13, 6, 3, '#59657a'); }
    }, INK);
    case 'trash': return canvas(19, 18, r => {
      const shut = f >= 2, y = shut ? 3 : 1;
      r(3, y + 4, 13, 12 - (shut ? 1 : 2), '#8fa0a8'); for (let i = 0; i < 4; i++) r(4 + i * 3 + (f === 3 ? 1 : 0), y + 5, 1, 9, '#66757e'); r(3, y + 4, 2, 10, '#b9c6cc');
      if (shut) { r(2, y + 2, 15, 3, '#b9c6cc'); r(2, y + 4, 15, 1, '#66757e'); r(7, y, 5, 2, '#66757e'); }
      else { r(4, 4, 11, 4, '#232840'); r(5, 5, 3, 2, '#ffe27a'); r(11, 5, 3, 2, '#ffe27a'); r(5, 5, 1, 2, INK); r(11, 5, 1, 2, INK); r(1, 1, 16, 2, '#b9c6cc'); r(1, 2, 16, 1, '#66757e'); r(7, 0, 5, 1, '#66757e'); r(f ? 3 : 5, 15, 4, 2, '#f07a35'); r(f ? 12 : 10, 15, 4, 2, '#f07a35'); }
    }, INK);
    case 'cart': return canvas(24, 22, r => {
      const flat = f === 2, y = flat ? 10 : 8;
      if (!flat) { r(11, 3, 1, 5, '#8892a8'); for (let i = 0; i < 6; i++) r(3 + i * 3, 1, 3, 3, i % 2 ? '#fff6dc' : '#e2452f'); r(6, 0, 12, 1, '#ffd23c'); }
      r(2, y, 19, 17 - y, '#dfe5ec'); r(2, y, 19, 1, '#ffffff'); r(2, 15, 19, 2, '#e2452f'); r(4, y + 2, 3, 3, '#fff'); r(4, y + 3, 2, 2, INK); r(3, y + 1, 4, 1, INK);
      r(10, y + 2, 9, 3, '#e8b060'); r(9, y + 3, 11, 1, '#c8432f'); r(21, y + 1, 2, 2, '#8892a8');
      for (const x of [4, 15]) { r(x, 17, 4, 4, '#3a3a4e'); r(x + (f ? 1 : 2), 18, 1, 1, '#d6dbe6'); }
    }, INK);
    case 'pizza': return canvas(18, 18, r => { r(2, 3, 14, 3, '#d9934a'); r(2, 3, 14, 1, '#f0b870'); for (let i = 0; i < 10; i++) r(3 + i * 0.6, 6 + i, 12 - i * 1.2, 1, '#ffcf4a'); disc(r, 6, 8, 1, '#d8432f'); disc(r, 11, 7, 1, '#d8432f'); disc(r, 9, 11, 1, '#d8432f'); r(8, 9, 1, 1, INK); r(12, 9, 1, 1, INK); }, INK);
    case 'coffee': return canvas(18, 18, r => { r(4, 4, 10, 2, '#fff'); r(5, 6, 8, 9, '#3f7fb8'); r(5, 6, 1, 9, '#6fa8d8'); r(5, 9, 8, 3, '#fff6dc'); r(7, 10, 1, 1, INK); r(10, 10, 1, 1, INK); r(6, 14, 6, 1, '#2f6090'); r(7, 1, 1, 2, '#fff'); r(10, 0, 1, 3, '#fff'); }, INK);
    case 'bagel': return canvas(18, 18, (r, g) => { disc(r, 8, 9, 6, '#d9934a'); disc(r, 8, 8, 5, '#eeb468'); g.clearRect(7, 8, 3, 3); for (const [x, y] of [[4, 7], [7, 4], [11, 5], [12, 9], [5, 11], [10, 12]]) r(x, y, 1, 1, '#fff6dc'); }, INK);
    case 'minibagel': return canvas(18, 18, (r, g) => { disc(r, 8, 8, 3, '#eeb468'); g.clearRect(8, 8, 1, 1); r(6, 6, 2, 1, '#fff6dc'); }, INK);
    case 'postcardN': return canvas(18, 18, r => { r(2, 4, 14, 10, '#fdf7e6'); r(3, 5, 7, 8, '#8fc6e4'); r(5, 8, 3, 5, '#5cae92'); r(5, 6, 2, 2, '#5cae92'); r(8, 5, 1, 4, '#5cae92'); r(8, 5, 1, 1, '#ffd23c'); r(3, 12, 7, 1, '#4a7fa0'); r(12, 5, 3, 3, '#c3392f'); r(11, 10, 4, 1, '#9aa'); r(11, 12, 4, 1, '#9aa'); }, INK);
    case 'apple': case 'apple2': return canvas(16, 16, r => { r(0, 0, 16, 16, '#6e0f1c'); r(1, 1, 14, 14, kind === 'apple2' ? '#f0484a' : '#d92b35'); r(1, 1, 14, 1, '#ff8a7a'); r(4, 6, 8, 5, '#ffd45a'); r(5, 5, 2, 1, '#ffd45a'); r(9, 5, 2, 1, '#ffd45a'); r(5, 11, 6, 1, '#ffd45a'); r(6, 12, 1, 1, '#ffd45a'); r(9, 12, 1, 1, '#ffd45a'); r(8, 3, 1, 3, '#ffe9a6'); r(9, 3, 2, 1, '#a8e07a'); r(5, 7, 1, 2, '#fff6c8'); });
    case 'signal': return canvas(20, 48, r => { // crossing light: orange hand, then white walker once passed
      r(9, 20, 2, 28, '#6d7684'); r(7, 45, 6, 3, '#6d7684'); r(2, 2, 16, 18, '#e0a020'); r(4, 4, 12, 14, '#20202e');
      if (f) { r(9, 5, 2, 2, '#fff'); r(8, 7, 4, 5, '#fff'); r(6, 8, 2, 2, '#fff'); r(12, 9, 2, 1, '#fff'); r(7, 12, 2, 4, '#fff'); r(11, 12, 2, 2, '#fff'); r(12, 14, 2, 2, '#fff'); }
      else { r(6, 9, 7, 6, '#ff8a3c'); r(7, 6, 1, 4, '#ff8a3c'); r(9, 5, 1, 5, '#ff8a3c'); r(11, 6, 1, 4, '#ff8a3c'); r(13, 10, 1, 3, '#ff8a3c'); r(8, 15, 4, 1, '#ff8a3c'); }
    }, INK);
  }
  return undefined;
}

export function nyVisual(v: Visual) {
  const w = v.w * 16, h = (G - v.row) * 16; // sidewalk shed: posts always reach the street
  return canvas(w + 4, h, r => {
    for (let x = 6; x < w; x += Math.floor((w - 14) / 2)) { r(x, 14, 3, h - 14, '#a3b5a6'); r(x - 2, h - 3, 7, 3, '#a3b5a6'); }
    for (let i = 0; i < 12; i++) { r(9 + i, 26 - i, 1, 1, '#a3b5a6'); r(w - 8 - i, 26 - i, 1, 1, '#a3b5a6'); }
    r(0, 0, w + 4, 15, INK); r(1, 0, w + 2, 2, '#eaf6d8'); r(1, 2, w + 2, 12, '#2f7d5a'); for (let x = 12; x < w; x += 12) r(x, 3, 1, 11, '#256548'); r(1, 12, w + 2, 2, '#256548');
  });
}

export function nyVehicle(kind: string, w: number): { c: HTMLCanvasElement; oy: number } | undefined {
  const windows = (r: Rect, y: number, h: number, c: string, step = 12, from = 6, to = w - 8) => { for (let x = from; x + step - 3 <= to; x += step) { r(x, y, step - 3, h, c); r(x, y, step - 3, 2, '#ffffff'); } };
  const wheels = (r: Rect, xs: number[], y: number) => { for (const x of xs) { r(x, y, 11, 11, '#2b2b3c'); r(x + 3, y + 3, 5, 5, '#b8bfce'); } };
  if (kind === 'nyferry') return { oy: 14, c: canvas(w, 56, r => {
    r(w / 2 - 1, 0, 2, 14, '#dfe5ec'); r(w / 2 + 1, 1, 10, 6, '#3f7fb8'); r(0, 14, w, 3, '#fff6dc'); r(0, 17, w, 2, INK); r(3, 19, w - 6, 13, '#f7f9fb'); windows(r, 21, 8, '#5fa3c6', 11);
    r(0, 32, w, 3, '#f0a03c'); r(0, 35, w, 11, '#2f6090'); r(3, 46, w - 6, 6, '#234a72'); r(3, 38, w - 6, 1, '#8fc6e4'); mid(r, 'EAST RIVER', w / 2, 35, '#fff');
  }) };
  if (kind === 'cab') return { oy: 0, c: canvas(w, 31, r => {
    r(6, 0, w - 12, 3, '#fff6dc'); r(6, 3, w - 12, 1, INK); r(7, 4, w - 14, 9, '#f2b824'); r(10, 5, 19, 7, '#a8dfe6'); r(32, 5, 19, 7, '#a8dfe6'); r(0, 12, w, 12, '#f2b824'); r(0, 12, w, 1, '#ffe27a'); r(0, 23, w, 1, '#a87408'); r(0, 14, 3, 3, '#fff6dc'); r(w - 3, 14, 3, 3, '#ff6a5a');
    mid(r, 'TAXI', w / 2, 12, INK); wheels(r, [6, w - 17], 20);
  }) };
  if (kind === 'citybus') return { oy: 0, c: canvas(w, 60, r => {
    r(0, 0, w, 3, '#fff6dc'); r(0, 3, w, 2, INK); r(1, 5, w - 2, 47, '#e9eef4'); r(1, 30, w - 2, 8, '#2f6fb0'); r(1, 38, w - 2, 2, '#ffd23c'); r(1, 5, w - 2, 3, '#2f6fb0'); windows(r, 11, 15, '#7fb4cc', 12, 20);
    r(5, 11, 11, 39, '#b9d3e0'); r(10, 11, 1, 39, '#2f6090'); mid(r, 'M42', w / 2 + 6, 28, '#fff'); r(w - 3, 42, 2, 4, '#ff6a5a'); wheels(r, [18, w - 25], 48);
  }) };
  if (kind === 'tourbus') return { oy: 0, c: canvas(w, 62, r => {
    r(0, 0, w, 3, '#fff6dc'); r(0, 3, w, 2, INK); r(1, 5, w - 2, 48, '#d23a3a'); r(1, 5, w - 2, 14, '#e8574a'); mid(r, 'NYC TOUR', w / 2, 6, '#fff6dc'); r(1, 19, w - 2, 1, '#8f1f28'); windows(r, 23, 14, '#a8dfe6', 13, 20); r(5, 23, 11, 28, '#cfeee8'); r(10, 23, 1, 28, '#8f1f28');
    r(1, 41, w - 2, 3, '#ffd04a'); r(w - 3, 46, 2, 4, '#fff6dc'); wheels(r, [20, w - 29], 50);
  }) };
  if (kind === 'nytrain') return { oy: 0, c: canvas(w, 32, r => {
    r(0, 0, w, 3, '#fff6dc'); r(0, 3, w, 2, INK); r(1, 5, w - 2, 21, '#c3ccd6'); r(1, 20, w - 2, 1, '#8a96a4'); r(1, 22, w - 2, 1, '#8a96a4'); r(1, 5, w - 2, 2, '#dfe6ee'); windows(r, 9, 9, '#ffeec0', 14, 24, w - 24);
    for (let x = 38; x < w - 30; x += 28) { r(x - 1, 8, 12, 18, '#aab5c2'); r(x + 4, 8, 1, 18, '#6d7a8a'); r(x + 1, 10, 3, 7, '#ffeec0'); r(x + 6, 10, 3, 7, '#ffeec0'); } bullet(r, '2', 12, 15); bullet(r, '3', w - 13, 15);
    r(1, 24, w - 2, 2, '#7a8696'); for (const x of [8, 20, w - 28, w - 16]) r(x, 26, 8, 6, '#2b2b3c');
  }) };
  return undefined;
}

/** Stepped limestone tower with a mast. */
function empire(r: Rect, cx: number, base: number, h: number, a: string, b: string, lit: string) {
  const s = h / 206, tier = (w: number, from: number, to: number) => { const x = cx - w * s / 2, y = base - to * s; r(x, y, w * s, (to - from) * s, a); for (let k = 3; k < w * s - 3; k += 5) r(x + k, y + 2, 2, (to - from) * s - 2, b); if (s > 0.8) for (let yy = y + 5; yy < base - from * s - 3; yy += 7) for (let k = 3; k < w * s - 3; k += 5) if ((yy * 7 + k * 3) % 5 < 2) r(x + k, yy, 2, 3, lit); };
  tier(84, 0, 26); tier(66, 26, 44); tier(48, 44, 138); tier(38, 138, 152); tier(26, 152, 160); tier(12, 160, 172); r(cx - 3 * s, base - 184 * s, 6 * s, 12 * s, b); r(cx - 1, base - 206 * s, 2, 24 * s, b);
}

export function nyDecor(key: string): HTMLCanvasElement | undefined {
  if (key.startsWith('stoop')) { // Brownstone front with its steps, washed pale
    const c = ['#b98a78', '#a8857c'][+key[5]];
    return canvas(84, 100, (r, g) => {
      r(2, 0, 80, 100, c); r(0, 0, 84, 5, '#8d6a60'); for (let i = 0; i < 10; i++) r(4 + i * 8, 5, 3, 3, '#8d6a60');
      for (const y of [14, 44]) for (const x of [10, 34, 58]) { r(x - 1, y - 2, 16, 2, '#d8b8a4'); r(x, y, 14, 21, '#ffe3b0'); r(x + 6, y, 1, 21, c); r(x, y + 10, 14, 1, c); }
      r(54, 66, 22, 34, '#8d6a60'); r(57, 69, 16, 24, '#5e4a58'); r(60, 72, 4, 9, '#ffe3b0'); r(66, 72, 4, 9, '#ffe3b0'); for (let i = 0; i < 4; i++) r(48 - i * 4, 90 + i * 3, 32 + i * 4, 3, i % 2 ? '#c9a090' : '#b98a78'); r(10, 76, 14, 16, '#ffe3b0'); r(16, 76, 1, 16, c); veil(r, g, 84, 100, '#eee4dc90');
    });
  }
  if (key.startsWith('shop')) {
    const k = +key[4], name = ['BOOKS', 'RECORDS'][k], c = ['#3f7f9a', '#a8566a'][k];
    return canvas(72, 60, (r, g) => { r(0, 0, 72, 60, '#5d5670'); r(3, 3, 66, 16, c); mid(r, name, 36, 5, '#fff'); r(4, 23, 42, 34, '#cfeaf0'); for (let i = 0; i < 6; i++) for (let y = 0; y < 3; y++) r(6 + i * 7, 27 + y * 10, 5, 7, ['#e8695a', '#ffd45a', '#5cb87a', '#4c8ed6'][(i + y * 2) % 4]); r(50, 23, 17, 37, '#a9d8d4'); r(58, 23, 1, 37, '#5d5670'); veil(r, g, 72, 60, '#c9c4e084'); });
  }
  switch (key) {
    case 'bridge': return canvas(340, 118, (r, g) => { // stone tower and cables of the Brooklyn Bridge, washed pale
      for (let x = 0; x < 340; x++) { const d = Math.abs(x - 170) / 170, y = 18 + 92 * (1 - (1 - d) ** 2); r(x, y, 1, 2, '#a8acae'); if (x % 9 === 0) r(x, y, 1, 118 - y, '#bfc3c4'); }
      r(144, 8, 52, 110, '#c4ab9a'); r(141, 4, 58, 5, '#b39a8a'); for (const x of [151, 173]) { r(x, 46, 16, 72, '#b4cbd6'); for (let i = 0; i < 10; i++) r(x + i * 0.8, 46 - i * 1.6, 16 - i * 1.6, 2, '#b4cbd6'); } for (let y = 14; y < 118; y += 8) r(144, y, 7, 1, '#b39a8a'); veil(r, g, 340, 118, '#eef0ea78');
    });
    case 'maple': return canvas(60, 76, (r, g) => { r(27, 38, 6, 38, '#7a5a58'); r(20, 43, 9, 3, '#7a5a58'); for (const [x, y, d, c] of [[29, 21, 17, '#e88a4a'], [13, 31, 11, '#d9704a'], [46, 30, 12, '#e88a4a'], [24, 15, 11, '#f6b45a'], [44, 24, 7, '#f6b45a'], [12, 27, 6, '#f0a050']] as [number, number, number, string][]) disc(r, x, y, d, c); const q = rng(5); for (let i = 0; i < 40; i++) r(6 + q() * 48, 8 + q() * 32, 2, 1, '#ffd88a'); veil(r, g, 60, 76, '#f4e8da70'); });
    case 'subIn': case 'subOut': return canvas(48, 78, (r, g) => {
      for (const x of [3, 42]) { r(x, 12, 3, 66, '#4f7f68'); disc(r, x + 1, 8, 4, '#8fd8a0'); } r(6, 34, 36, 44, '#4a4d66'); for (let i = 0; i < 6; i++) r(8 + i * 2, 44 + i * 5, 32 - i * 2, 2, '#5d617c'); r(2, 17, 44, 14, '#2a2c3c');
      if (key === 'subIn') { mid(r, 'SUBWAY', 25, 18, '#fff'); r(20, 65, 8, 5, '#ffd23c'); for (let i = 0; i < 6; i++) r(18 + i, 70 + i, 12 - i * 2, 1, '#ffd23c'); } else { mid(r, 'EXIT', 24, 18, '#ffd23c'); veil(r, g, 48, 78, '#c9c4e084'); }
    });
    case 'tank': return canvas(38, 54, (r, g) => { for (const x of [6, 18, 30]) r(x, 34, 2, 20, '#7a5a5e'); for (let i = 0; i < 12; i++) { r(7 + i * 2, 37 + i, 2, 1, '#7a5a5e'); r(29 - i * 2, 37 + i, 2, 1, '#7a5a5e'); } r(4, 12, 30, 22, '#a87c70'); for (let i = 0; i < 10; i++) r(18 - i * 1.7, 2 + i, 2 + i * 3.4, 1, '#8a666a'); for (let x = 7; x < 34; x += 5) r(x, 12, 1, 22, '#967068'); for (const y of [17, 26]) r(4, y, 30, 1, '#8a666a'); veil(r, g, 38, 54, '#e8b8a478'); });
    case 'vent': return canvas(30, 20, (r, g) => { r(0, 5, 30, 15, '#a08088'); for (const x of [3, 17]) { r(x, 8, 10, 9, '#8a6a74'); r(x + 4, 8, 2, 9, '#b09098'); r(x, 12, 10, 1, '#b09098'); } veil(r, g, 30, 20, '#e8b8a478'); });
    case 'empireState': return canvas(108, 206, (r, g) => { empire(r, 54, 206, 206, '#b49aa4', '#9a8492', '#ffe6a8'); r(44, 184, 20, 22, '#7a6474'); r(47, 187, 14, 19, '#ffe08a'); r(53, 187, 2, 19, '#7a6474'); veil(r, g, 108, 206, '#f0c4ac3c'); });
    case 'clarkSt': case 'timesSq': return canvas(98, 24, (r, g) => { for (let x = 0; x < 98; x += 6) for (let y = 0; y < 24; y += 6) r(x, y, 5, 5, (x + y) % 12 ? '#a9c6d8' : '#b9d2de'); mid(r, key === 'clarkSt' ? 'CLARK ST' : 'TIMES SQ', 49, 6, '#2c4f7a'); veil(r, g, 98, 24, '#eef0ea40'); });
    case 'exit': return canvas(80, 84, (r, g) => { r(30, 0, 42, 84, '#8b94a2'); for (let i = 0; i < 9; i++) r(30 + i * 4, 78 - i * 6, 42 - i * 4, 6, i % 2 ? '#9aa3b0' : '#929ba8'); r(33, 4, 36, 15, '#2a2c3c'); mid(r, 'EXIT', 51, 6, '#fff'); veil(r, g, 80, 84, '#dfe2dc70'); });
  }
  return undefined;
}

function skyline(r: Rect, q: () => number, base: number, hs: [number, number], cols: string[], lit: string, chance: number) {
  for (let x = 0; x < W;) { const w = Math.min(W - x, 13 + Math.floor(q() * 14)), h = hs[0] + q() * hs[1], c = cols[Math.floor(q() * cols.length)]; r(x, base - h, w - 1, h, c); if (q() > 0.6) r(x + 3, base - h - 6, w - 8, 6, c); for (let y = base - h + 5; y < base - 3; y += 6) for (let k = x + 3; k < x + w - 3; k += 4) if (q() < chance) r(k, y, 2, 3, lit); x += w; }
}
export function nyBackdrop(t: ZoneTheme): Layer[] {
  if (t === 'brooklyn') return [
    { key: 'nsk0', c: sky(['#5fa4d0', '#78b4d8', '#92c4de', '#acd2e2', '#c6dfe4', '#dde8e0', '#f0eeda', '#f8ecd0']), speed: 0, y: 0 },
    { key: 'ncl0', c: clouds('#ffffff', '#e4eef2'), speed: 0.05, y: 4, drift: 3 },
    { key: 'nfa0', c: canvas(W, 190, (r, g) => {
      skyline(r, rng(41), 160, [34, 66], ['#b4c6d2', '#c2d0d6', '#a9bccb'], '#dbe6e8', 0.5); empire(r, 120, 160, 136, '#aabccb', '#bccbd4', '#dbe6e8'); empire(r, 700, 160, 128, '#aabccb', '#bccbd4', '#dbe6e8');
      r(0, 158, W, 32, '#a8c8d6');
      for (let x = 250; x < 640; x++) { const d = x < 330 ? (330 - x) / 80 : x > 560 ? (x - 560) / 80 : 1 - Math.abs(x - 445) / 115, y = 74 + 58 * (x < 330 || x > 560 ? d : 1 - (1 - d) ** 2); r(x, y, 1, 2, '#9aa3a8'); if (x % 7 === 0) r(x, y, 1, 138 - y, '#b2babd'); } r(230, 136, 430, 4, '#9aa3a8'); // Brooklyn Bridge
      for (const x of [318, 548]) { r(x, 64, 26, 110, '#c0a898'); r(x - 1, 62, 28, 4, '#ae9688'); for (const k of [4, 15]) { r(x + k, 88, 7, 48, '#a8c4d2'); r(x + k + 1, 85, 5, 3, '#a8c4d2'); r(x + k + 2, 83, 3, 2, '#a8c4d2'); } }
      veil(r, g, W, 190, '#e8eee850');
    }), speed: 0.12, y: 34 },
    { key: 'nmi0', c: canvas(W, 200, (r, g) => {
      const q = rng(29), cs = ['#b07a68', '#c49a82', '#a06a60', '#bc8c6c', '#c8a898'];
      for (let x = 0, i = 0; x < W; i++) {
        const w = Math.min(W - x, 48 + Math.floor(q() * 16)), h = 92 + q() * 30, y = 200 - h, c = cs[i % 5]; r(x, y, w, h, c); r(x - 1, y, w + 1, 5, '#8a6258'); for (let k = x + 2; k < x + w - 3; k += 7) r(k, y + 5, 3, 3, '#8a6258'); r(x + w - 1, y, 1, h, '#8a6258');
        for (let yy = y + 14; yy < 176; yy += 27) for (let k = x + 6; k < x + w - 11; k += 15) { r(k - 1, yy - 2, 11, 2, '#e0c4b0'); r(k, yy, 9, 16, q() > 0.5 ? '#ffe6b4' : '#8a90a0'); r(k + 4, yy, 1, 16, c); r(k, yy + 8, 9, 1, c); }
        if (i % 3 === 1) for (let yy = y + 32; yy < 180; yy += 27) for (let k = 0; k < 13; k++) r(x + w / 2 - 6 + k, yy + k, 2, 1, '#6e5a5e'); x += w;
      }
      for (let x = 10; x < W; x += 74) { const y = 146 + q() * 16; r(x + 9, y, 4, 60, '#8a6a62'); for (const [a, b, d, c] of [[10, 0, 14, '#e8985a'], [-1, 7, 9, '#dc7c50'], [22, 6, 10, '#e8985a'], [7, -4, 8, '#f6bc6c']] as [number, number, number, string][]) disc(r, x + a, y + b, d, c); }
      veil(r, g, W, 200, '#f4eadea0');
    }), speed: 0.4, y: 24 },
    { key: 'npe0', c: canvas(W, 200, r => { const q = rng(35); for (let i = 0; i < 30; i++) r(q() * W, q() * 200, 2, 2, q() > 0.5 ? '#e8884a' : '#f0b04a'); }), speed: 0.7, y: 0, drift: 12 },
  ];
  if (t === 'times') return [
    { key: 'nsk1', c: sky(['#1c2050', '#28285e', '#38306c', '#4c3a7a', '#624686', '#7a5490', '#926498', '#a8749c']), speed: 0, y: 0 },
    { key: 'nfa1', c: canvas(W, 200, r => skyline(r, rng(51), 200, [90, 100], ['#4a4684', '#554c8c', '#403e78'], '#c8a890', 0.35)), speed: 0.15, y: 24 },
    { key: 'nmi1', c: canvas(W, 214, (r, g) => {
      const q = rng(61), ads = ['THEATER', 'JAZZ', 'MUSICAL', 'PIZZA', 'TONIGHT', 'HOTEL', 'DANCE', 'BAGELS'], cols = ['#ff5fa8', '#4fd8e8', '#ffd04a', '#8fe07a', '#ff8a4a', '#8a8aff'];
      for (let x = 0, i = 0; x < W; i++) {
        const w = Math.min(W - x, 70 + Math.floor(q() * 34)), h = 136 + q() * 66, y = 214 - h, c = ['#565088', '#6a5c94', '#4c5890', '#645486'][i % 4]; r(x, y, w, h, c);
        for (let yy = y + 8; yy < 208; yy += 11) for (let k = x + 5; k < x + w - 6; k += 8) r(k, yy, 5, 6, q() > 0.45 ? '#ffe0a0' : '#7f78a8');
        let sy = y + 10; for (let n = 0; n < 3 && w > 60; n++) { // stacked lit billboards
          const s = cols[(i * 2 + n) % 6], t2 = ads[(i * 3 + n) % 8], sh = n === 1 ? 34 : 20; r(x + 5, sy, w - 10, sh, '#221c40'); r(x + 6, sy + 1, w - 12, sh - 2, s); if (n === 1) { r(x + 8, sy + 3, w - 16, sh - 6, '#2c2450'); if (t2.length < 6) { disc(r, x + 18, sy + 17, 7, s); mid(r, t2, x + w / 2 + 8, sy + 11, '#fff'); } else mid(r, t2, x + w / 2, sy + 11, '#fff'); } else mid(r, t2, x + w / 2, sy + 4, '#2c2450'); sy += sh + 12;
        } x += w;
      }
      veil(r, g, W, 214, '#a894c8a0');
    }), speed: 0.4, y: 10 },
  ];
  if (t === 'empire') return [
    { key: 'nsk2', c: canvas(400, H, (r, g) => { g.drawImage(sky(['#5a6ca4', '#7a7cb0', '#9c8ab6', '#c09ab4', '#e0aca8', '#f4c09c', '#fcd49c', '#fee4b0']), 0, 0); disc(r, 110, 140, 18, '#fff4cc'); }), speed: 0, y: 0 },
    { key: 'ncl2', c: clouds('#f8d0bc', '#d4a4b4'), speed: 0.05, y: 14, drift: 2 },
    { key: 'nfa2', c: canvas(W, 280, (r, g) => {
      skyline(r, rng(71), 170, [30, 60], ['#a88cae', '#b496b0', '#9c84aa'], '#fbd8b0', 0.3); const x = 560; r(x - 11, 70, 22, 100, '#a08aae'); r(x - 8, 58, 16, 12, '#a08aae'); for (let i = 0; i < 26; i++) r(x - 6 + i * 0.24, 58 - i, 12 - i * 0.48, 1, i % 6 < 2 ? '#fbe0b8' : '#b8a0ba'); r(x, 18, 1, 16, '#b8a0ba'); // tapering crown
      r(0, 168, W, 112, '#c8a0ae'); const q = rng(73); for (let i = 0; i < 160; i++) r(q() * W, 172 + q() * 100, 4 + q() * 12, 1, q() > 0.5 ? '#f8d0b4' : '#b490a6'); veil(r, g, W, 280, '#f0c8b838');
    }), speed: 0.1, y: 0 },
    { key: 'nmi2', c: canvas(W, 170, (r, g) => { const q = rng(83); skyline(r, q, 170, [84, 56], ['#a07c94', '#94748e', '#ac869a'], '#f8d4ae', 0.35); for (let x = 30; x < W; x += 130) { const y = 26 + q() * 14; r(x + 2, y + 14, 1, 20, '#94748e'); r(x + 13, y + 14, 1, 20, '#94748e'); r(x, y, 16, 15, '#ac869a'); for (let i = 0; i < 6; i++) r(x + 7 - i * 1.4, y - 6 + i, 2 + i * 2.8, 1, '#94748e'); } veil(r, g, W, 170, '#eec0b46c'); }), speed: 0.35, y: 116 },
  ];
  return [{ key: 'nmt', c: canvas(400, H, (r, g) => {
    r(0, 0, 400, H, '#d2d6d2'); for (let y = 0; y < H; y += 7) for (let x = -7; x < 400; x += 14) r(x + (y % 14 ? 7 : 0), y, 13, 6, '#f0f1ea');
    for (let x = 34; x < 400; x += 100) for (let k = 0; k < 9; k++) { r(x + 6 + k * 8, 52, 4, 4, '#dccb9c'); r(x + 10 + k * 8, 56, 4, 4, '#b8cdd8'); } // loose mosaic tiles, never a solid bar
    for (const x of [84, 284]) { bullet(r, '2', x - 9, 91); bullet(r, '3', x + 9, 91); }
    for (let x = 20; x < 400; x += 100) { r(x, 0, 14, H, '#4f8a70'); r(x, 0, 3, H, '#74a88e'); r(x + 11, 0, 3, H, '#3c7058'); r(x + 5, 0, 4, H, '#44795f'); for (let y = 8; y < H; y += 16) { r(x + 1, y, 1, 1, '#a8cdb8'); r(x + 12, y, 1, 1, '#a8cdb8'); } r(x - 3, 40, 20, 4, '#4f8a70'); }
    g.fillStyle = '#ecefe888'; g.fillRect(0, 0, 400, H);
  }), speed: 0.5, y: 0 }];
}
