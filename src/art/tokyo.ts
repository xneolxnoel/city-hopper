import { canvas, disc, INK, Rect, rng, zh } from './px';
import { G, Visual, ZoneTheme } from '../sim/types';
import { clouds, Layer, sky } from './backdrops';

/* Tokyo art. Same canvas sizes as the Hong Kong set so the scene can swap one for the other.
   Rule for the whole game: only things you can stand on get a dark outline and a light top. */
const W = 800, H = 224;
const veil = (r: Rect, g: CanvasRenderingContext2D, w: number, h: number, c: string) => { g.globalCompositeOperation = 'source-atop'; r(0, 0, w, h, c); g.globalCompositeOperation = 'source-over'; };

export function tkSprite(kind: string, f = 0): HTMLCanvasElement | undefined {
  switch (kind) {
    case 'tanuki': return canvas(18, 17, r => {
      if (f === 2) { r(2, 12, 14, 3, '#9a6b45'); r(3, 11, 6, 2, '#c89a6a'); r(4, 12, 4, 1, '#4a3028'); return; }
      r(12, 6, 4, 4, '#7a5236'); r(15, 5, 2, 4, '#4a3028'); r(5, 8, 10, 6, '#9a6b45'); r(7, 10, 5, 4, '#e6c79a');
      r(2, 3, 9, 7, '#b5835a'); r(2, 1, 2, 3, '#7a5236'); r(8, 1, 2, 3, '#7a5236'); r(2, 5, 3, 2, '#4a3028'); r(7, 5, 3, 2, '#4a3028'); r(3, 5, 1, 1, '#fff'); r(8, 5, 1, 1, '#fff'); r(4, 7, 4, 2, '#e6c79a'); r(5, 7, 2, 1, INK);
      r(3, 0, 5, 1, '#5cb87a'); r(f ? 5 : 6, 14, 3, 2, '#4a3028'); r(f ? 12 : 10, 14, 3, 2, '#4a3028');
    }, INK);
    case 'crow': return canvas(24, 18, r => {
      if (f === 2) { r(3, 9, 18, 3, '#6670a6'); return; }
      r(6, 8, 12, 4, '#6670a6'); r(3, 6, 5, 5, '#8089bd'); r(0, 8, 3, 2, '#e0a83c'); r(4, 7, 2, 2, '#fff'); r(4, 7, 1, 2, INK); r(17, 9, 5, 2, '#4f588c');
      if (f === 0) { r(9, 2, 7, 6, '#8089bd'); r(12, 0, 6, 3, '#4f588c'); } else { r(9, 11, 7, 4, '#8089bd'); r(12, 13, 6, 3, '#4f588c'); }
    }, INK);
    case 'daruma': return canvas(19, 18, r => {
      const shut = f >= 2, y = shut ? 2 : 0;
      r(5, y + 1, 9, 1, '#d8313a'); r(3, y + 2, 13, 2, '#d8313a'); r(2, y + 4, 15, 8, '#d8313a'); r(3, y + 12, 13, 2, '#a81f2c'); r(4, y + 2, 5, 1, '#ff7a6e');
      if (shut) { const o = f === 3 ? 3 : 0; r(3, y + 5 + o, 13, 1, '#ffd45a'); r(6 - o, y + 8, 2, 3, '#ffd45a'); r(11 + (o ? 1 : 0), y + 8, 2, 3, '#ffd45a'); }
      else { r(4, 4, 11, 6, '#fbe3c4'); r(4, 4, 4, 1, INK); r(10, 4, 4, 1, INK); r(5, 5, 3, 3, '#fff'); r(10, 5, 3, 3, '#fff'); r(5, 6, 2, 2, INK); r(10, 6, 2, 2, INK); r(7, 9, 4, 1, INK); r(6, 11, 6, 1, '#ffd45a'); r(f ? 3 : 5, 14, 4, 3, '#ffd45a'); r(f ? 12 : 10, 14, 4, 3, '#ffd45a'); }
    }, INK);
    case 'robot': return canvas(24, 22, r => {
      const y = f === 2 ? 9 : 2, h = 17 - y; r(3, y, 18, h, '#eef2f6'); r(3, y, 18, 2, '#ffffff'); r(3, y + h - 2, 18, 2, '#3f9ed0'); r(17, y + 2, 4, h - 4, '#cdd6e0');
      r(4, y + 3, 10, 5, '#232840'); r(5, y + 4, 2, 2, '#6ff0e0'); r(10, y + 4, 2, 2, '#6ff0e0'); if (f !== 2) { r(18, 0, 1, 3, '#7f8aa6'); r(17, 0, 3, 1, '#ff6a5a'); r(6, 11, 8, 2, '#ffb03c'); }
      for (const x of [4, 10, 16]) { r(x, 17, 4, 4, '#3a3a4e'); r(x + (f ? 1 : 2), 18, 1, 1, '#d6dbe6'); }
    }, INK);
    case 'onigiri': return canvas(18, 18, r => { for (let i = 0; i < 11; i++) r(8.5 - i * 0.62, 3 + i, 1 + i * 1.24, 1, '#fffdf4'); r(3, 13, 12, 2, '#fffdf4'); r(6, 10, 6, 5, '#26443a'); r(6, 8, 1, 1, INK); r(11, 8, 1, 1, INK); r(8, 5, 2, 2, '#e8553f'); }, INK);
    case 'matcha': return canvas(18, 18, r => { r(3, 6, 12, 3, '#8a4a34'); r(4, 6, 10, 2, '#8fc65a'); r(3, 9, 12, 3, '#a85a3e'); r(4, 12, 10, 2, '#a85a3e'); r(6, 14, 6, 1, '#6e3626'); r(5, 10, 3, 1, '#d08a68'); r(6, 2, 1, 2, '#fff'); r(10, 1, 1, 3, '#fff'); }, INK);
    case 'dango': return canvas(18, 18, r => { r(8, 1, 1, 16, '#c99a5b'); disc(r, 8, 4, 2, '#ff9ab8'); disc(r, 8, 9, 2, '#fff6e4'); disc(r, 8, 13, 2, '#8fc65a'); r(7, 3, 1, 1, '#ffe0ea'); }, INK);
    case 'dangoball': return canvas(18, 18, r => { disc(r, 8, 8, 3, '#ff9ab8'); r(7, 6, 2, 1, '#ffe6ee'); }, INK);
    case 'postcardT': return canvas(18, 18, r => { r(2, 4, 14, 10, '#fdf7e6'); r(3, 5, 7, 8, '#8fc6e4'); for (let i = 0; i < 4; i++) r(6 - i, 8 + i, 1 + i * 2, 1, i ? '#4a68a0' : '#fff'); r(3, 12, 7, 1, '#4a68a0'); r(4, 6, 2, 1, '#ff6a5a'); r(12, 5, 3, 3, '#c3392f'); r(11, 10, 4, 1, '#9aa'); r(11, 12, 4, 1, '#9aa'); }, INK);
    case 'fuku': case 'fuku2': return canvas(16, 16, r => { r(0, 0, 16, 16, '#6e0f1c'); r(1, 1, 14, 14, kind === 'fuku2' ? '#f0484a' : '#d92b35'); r(1, 1, 14, 1, '#ff8a7a'); zh(r, '福', 2, 2, '#ffe27a'); });
  }
  return undefined;
}

export function tkVisual(v: Visual) {
  const w = v.w * 16; // torii: you pass up through the beam and land on it
  const h = (G - v.row) * 16; // legs always reach the street
  return canvas(w + 4, h, r => {
    for (const x of [9, w - 11]) { r(x, 8, 6, h - 8, '#e08a76'); r(x, 8, 2, h - 8, '#eda592'); r(x - 1, h - 6, 8, 6, '#8d8490'); }
    r(8, 22, w - 12, 3, '#e08a76');
    r(0, 0, w + 4, 9, INK); r(1, 0, w + 2, 2, '#ffe2b0'); r(1, 2, w + 2, 3, '#e2452f'); r(1, 5, w + 2, 3, '#a82a22'); r(w / 2 - 3, 9, 10, 12, '#5a4350'); r(w / 2 - 2, 10, 8, 10, '#d8b25a');
  });
}

export function tkVehicle(kind: string, w: number): { c: HTMLCanvasElement; oy: number } | undefined {
  const windows = (r: Rect, y: number, h: number, c: string, step = 12) => { for (let x = 6; x < w - 12; x += step) { r(x, y, step - 3, h, c); r(x, y, step - 3, 2, '#ffffff'); } };
  if (kind === 'yakata') return { oy: 0, c: canvas(w, 54, r => {
    r(0, 0, w, 3, '#ffe2b0'); r(0, 3, w, 2, INK); r(3, 5, w - 6, 5, '#8a4a34'); r(6, 10, w - 12, 16, '#fff0c0'); for (let x = 6; x < w - 6; x += 10) r(x, 10, 2, 16, '#8a4a34');
    for (let x = 9; x < w - 8; x += 12) { r(x, 6, 5, 7, '#ff5a48'); r(x, 6, 5, 1, '#5a2a24'); r(x + 1, 8, 1, 4, '#ffb09a'); }
    r(0, 26, w, 3, '#d8a566'); r(1, 29, w - 2, 7, '#7a4426'); r(4, 36, w - 8, 6, '#5b321d');
  }) };
  if (kind === 'bus') return { oy: 0, c: canvas(w, 60, r => {
    r(0, 0, w, 3, '#fff6dc'); r(0, 3, w, 2, INK); r(1, 5, w - 2, 47, '#3f9e6a'); r(1, 27, w - 2, 8, '#f6efd9'); r(1, 35, w - 2, 2, '#e0a93a'); windows(r, 10, 14, '#a8dfe6');
    r(8, 12, 9, 38, '#cfeee8'); r(12, 12, 1, 38, '#2b6e4c'); r(w - 3, 40, 2, 4, '#ff6a5a'); for (const x of [14, w - 25]) { r(x, 48, 11, 11, '#2b2b3c'); r(x + 3, 51, 5, 5, '#b8bfce'); }
  }) };
  if (kind === 'taxi') return { oy: 0, c: canvas(w, 31, r => {
    r(6, 0, w - 12, 3, '#fff6dc'); r(6, 3, w - 12, 1, INK); r(7, 4, w - 14, 9, '#35406e'); r(10, 5, 17, 7, '#a8dfe6'); r(30, 5, 17, 7, '#a8dfe6'); r(0, 12, w, 12, '#35406e'); r(0, 12, w, 1, '#6a78ac'); r(0, 17, w, 1, '#e0a93a'); r(0, 14, 3, 3, '#ffd23c'); r(w - 3, 14, 3, 3, '#ff6a5a');
    for (const x of [8, w - 19]) { r(x, 20, 11, 11, '#2b2b3c'); r(x + 3, 23, 5, 5, '#b8bfce'); }
  }) };
  if (kind === 'train') return { oy: 0, c: canvas(w, 62, r => {
    r(0, 0, w, 3, '#f4f8fb'); r(0, 3, w, 2, INK); r(1, 5, w - 2, 47, '#cdd6de'); r(1, 7, w - 2, 5, '#6fbf4a'); r(1, 34, w - 2, 5, '#6fbf4a'); windows(r, 15, 14, '#6d8fa8', 14);
    for (let x = 18; x < w - 20; x += 42) { r(x, 13, 14, 39, '#e6ecf0'); r(x + 6, 13, 1, 39, '#8a98a6'); r(x + 2, 16, 4, 12, '#6d8fa8'); r(x + 8, 16, 4, 12, '#6d8fa8'); } r(4, 52, w - 8, 3, '#5a6478'); for (const x of [10, 24, w - 34, w - 20]) r(x, 54, 9, 8, '#2b2b3c');
  }) };
  if (kind === 'metro') return { oy: 0, c: canvas(w, 32, r => {
    r(0, 0, w, 3, '#fff6dc'); r(0, 3, w, 2, INK); r(1, 5, w - 2, 21, '#f0b02c'); r(1, 5, w - 2, 2, '#8a4a24'); windows(r, 9, 9, '#ffeec0', 14); for (let x = 20; x < w - 20; x += 42) { r(x, 8, 11, 18, '#d89420'); r(x + 5, 8, 1, 18, '#8a4a24'); r(x + 1, 10, 3, 7, '#ffeec0'); r(x + 7, 10, 3, 7, '#ffeec0'); }
    r(w - 4, 20, 3, 3, '#fff'); r(1, 24, w - 2, 2, '#b5701c'); for (const x of [8, 20, w - 28, w - 16]) r(x, 26, 8, 6, '#2b2b3c');
  }) };
  if (kind === 'gondola') return { oy: 40, c: canvas(w, 62, r => {
    r(3, 0, 1, 40, '#7f8cae'); r(w - 4, 0, 1, 40, '#7f8cae'); r(0, 40, w, 3, '#fff6dc'); r(0, 43, w, 2, INK); r(1, 45, w - 2, 13, '#e0a93a'); for (let x = 2; x < w - 4; x += 10) r(x, 45, 5, 13, '#4a4038'); r(1, 58, w - 2, 2, '#6b5230');
  }) };
  return undefined;
}

/** Curved lattice tower, painted in bands. */
function lattice(r: Rect, cx: number, base: number, h: number, red: string, pale: string, glow: string) {
  for (let i = 0; i < h; i++) {
    const t = i / h, half = t < 0.22 ? 1 : 1.5 + h * 0.2 * ((t - 0.2) / 0.8) ** 2, y = base - h + i, c = Math.floor(t * 9) % 2 ? pale : red;
    if (half < 5) { r(cx - half, y, half * 2, 1, c); continue; }
    const leg = Math.max(2, half * 0.2); r(cx - half, y, leg, 1, c); r(cx + half - leg, y, leg, 1, c);
    const k = i % 12, span = (half - leg) * (k / 12); r(cx - span, y, 1.4, 1, c); r(cx + span, y, 1.4, 1, c); if (!k && t < 0.86) r(cx - half, y, half * 2, 1, c);
  }
  const a = base - h * 0.42, b = base - h * 0.68, wa = h * 0.11, wb = h * 0.055; r(cx - wa, a - 9, wa * 2, 9, pale); r(cx - wa + 2, a - 6, wa * 2 - 4, 3, glow); r(cx - wb, b - 6, wb * 2, 6, pale); r(cx - wb + 1, b - 4, wb * 2 - 2, 2, glow);
}

export function tkDecor(key: string): HTMLCanvasElement | undefined {
  if (key.startsWith('stall')) { // Shopping-street stalls with striped cloths
    const k = +key[5], name = ['煎餅', '甘酒'][k], c = ['#d9574a', '#4a7fb0'][k];
    return canvas(92, 54, (r, g) => { r(2, 0, 88, 12, '#8a5a40'); r(30, 1, 32, 14, '#f7f1dc'); zh(r, name, 34, 2, '#a8302a'); r(4, 15, 84, 39, '#ffdf9a'); r(4, 15, 3, 39, '#8a5a40'); r(85, 15, 3, 39, '#8a5a40'); for (let i = 0; i < 10; i++) r(7 + i * 8, 15, 7, 11, i % 2 ? '#f7f1e0' : c); r(4, 40, 84, 14, '#a06a48'); for (let i = 0; i < 9; i++) r(9 + i * 9, 34, 6, 6, ['#e8a13c', '#fff6e2', '#e8839a'][i % 3]); veil(r, g, 92, 54, '#f3e6dc84'); });
  }
  if (key.startsWith('shop')) {
    const k = +key[4], name = ['薬局', '書店'][k], c = ['#2f8f7a', '#8a5ab0'][k];
    return canvas(72, 60, (r, g) => { r(0, 0, 72, 60, '#5d5670'); r(3, 3, 66, 16, c); zh(r, name, 23, 5, '#fff'); r(4, 23, 42, 34, '#cfeaf0'); for (let i = 0; i < 6; i++) for (let y = 0; y < 3; y++) r(6 + i * 7, 27 + y * 10, 5, 7, ['#e8695a', '#ffd45a', '#5cb87a', '#4c8ed6'][(i + y * 2) % 4]); r(50, 23, 17, 37, '#a9d8d4'); r(58, 23, 1, 37, '#5d5670'); veil(r, g, 72, 60, '#d9c3dc84'); });
  }
  switch (key) {
    case 'sakura': return canvas(60, 72, (r, g) => { r(27, 36, 6, 36, '#7a5a58'); r(20, 40, 9, 3, '#7a5a58'); for (const [x, y, d, c] of [[29, 20, 17, '#f2a8c0'], [13, 30, 11, '#f2a8c0'], [46, 29, 12, '#f2a8c0'], [25, 15, 11, '#fbc8d8'], [44, 24, 7, '#fbc8d8'], [12, 26, 6, '#fbc8d8']] as [number, number, number, string][]) disc(r, x, y, d, c); const q = rng(3); for (let i = 0; i < 40; i++) r(6 + q() * 48, 8 + q() * 32, 2, 1, '#fff0f4'); veil(r, g, 60, 72, '#f6ecec50'); });
    case 'stoneLamp': return canvas(22, 40, r => { r(8, 0, 6, 3, '#bdb8b4'); r(4, 3, 14, 3, '#bdb8b4'); r(6, 6, 10, 8, '#cbc6c0'); r(8, 8, 6, 5, '#ffe7a8'); r(8, 14, 6, 19, '#c2bdb7'); r(4, 34, 14, 6, '#b5b0ab'); });
    case 'subIn': case 'subOut': return canvas(48, 74, (r, g) => {
      r(4, 12, 40, 62, '#b9c0cc'); r(7, 28, 34, 46, '#4a4d66'); for (let i = 0; i < 7; i++) r(9 + i * 2, 38 + i * 5, 32 - i * 2, 2, '#5d617c'); r(4, 14, 40, 14, '#245aa0');
      if (key === 'subIn') { zh(r, '地下鉄', 5, 15, '#fff'); r(20, 61, 8, 5, '#ffd23c'); for (let i = 0; i < 6; i++) r(18 + i, 66 + i, 12 - i * 2, 1, '#ffd23c'); } else { zh(r, '出口', 12, 15, '#ffd23c'); veil(r, g, 48, 74, '#d9c3dc84'); }
    });
    case 'dog': return canvas(34, 48, (r, g) => { r(4, 26, 26, 22, '#9d95a4'); r(7, 31, 20, 9, '#b9b2be'); r(11, 13, 11, 13, '#7d6a5e'); r(8, 5, 12, 9, '#8a7568'); r(8, 2, 3, 4, '#7d6a5e'); r(17, 2, 3, 4, '#7d6a5e'); r(5, 9, 4, 4, '#a08a7a'); r(10, 8, 2, 2, INK); r(9, 20, 3, 6, '#8a7568'); r(16, 20, 3, 6, '#8a7568'); r(21, 18, 4, 4, '#7d6a5e'); veil(r, g, 34, 48, '#d9c3dc60'); });
    case 'tank': return canvas(38, 50, r => { for (const x of [6, 18, 30]) r(x, 30, 2, 20, '#3c4870'); r(6, 40, 26, 1, '#3c4870'); r(4, 8, 30, 23, '#465382'); r(8, 4, 22, 4, '#465382'); r(4, 8, 5, 23, '#526094'); for (const y of [14, 22]) r(4, y, 30, 1, '#3c4870'); });
    case 'vent': return canvas(30, 20, r => { r(0, 5, 30, 15, '#465382'); for (const x of [3, 17]) { r(x, 8, 10, 9, '#3c4870'); r(x + 4, 8, 2, 9, '#526094'); r(x, 12, 10, 1, '#526094'); } });
    case 'tokyoTower': return canvas(118, 206, (r, g) => { lattice(r, 59, 206, 204, '#e8583a', '#d9c4c4', '#ffe9a0'); r(44, 186, 30, 20, '#5d6488'); r(50, 190, 18, 16, '#ffe08a'); r(58, 190, 2, 16, '#5d6488'); veil(r, g, 118, 206, '#26346458'); });
  }
  return undefined;
}

export function tkBackdrop(t: ZoneTheme): Layer[] {
  if (t === 'asakusa') return [
    { key: 'tsk0', c: sky(['#6fb6de', '#86c4e4', '#9dd0e8', '#b4dcea', '#cae6ea', '#deeee8', '#eff2e4', '#f8f0de']), speed: 0, y: 0 },
    { key: 'tcl0', c: clouds('#ffffff', '#e2f0f4'), speed: 0.05, y: 4, drift: 3 },
    { key: 'tfa0', c: canvas(W, 180, (r, g) => {
      for (const o of [90, 590]) for (let i = 0; i < 74; i++) { const h = i * 1.5 + 4; r(o - h, 70 + i, h * 2, 1, i < 17 + ((i * 7) % 3) ? '#f6fafb' : '#a9c4d8'); }
      const q = rng(8); for (let x = 0; x < W; x += 17) { const h = 34 + q() * 44; r(x, 180 - h, 15, h, q() > 0.5 ? '#b9cdd4' : '#c6d5d6'); for (let y = 186 - h; y < 176; y += 7) for (let k = x + 3; k < x + 12; k += 4) r(k, y, 2, 3, '#d9e6e6'); }
      const x = 330; for (let i = 0; i < 150; i++) { const w = i < 34 ? 1 : 2 + (i - 34) * 0.06; r(x - w, 24 + i, w * 2, 1, '#b2c6d2'); } r(x - 7, 82, 14, 7, '#c4d5de'); r(x - 5, 66, 10, 4, '#c4d5de'); // broadcasting tower across the river
      veil(r, g, W, 180, '#e6f0ee50');
    }), speed: 0.12, y: 44 },
    { key: 'tmi0', c: canvas(W, 210, (r, g) => {
      const q = rng(14), names = ['天丼', '煎餅', '甘酒', '寿司', '団子'];
      for (let x = 0, i = 0; x < W; i++) {
        const w = Math.min(W - x, 60 + Math.floor(q() * 34)), h = 58 + q() * 34, y = 210 - h, c = ['#c9a07a', '#d8c4a4', '#b98a70', '#c4b49c'][i % 4];
        r(x + 2, y, w - 4, h, c); for (let k = 0; k < 9; k++) r(x + 8 - k, y - 9 + k, w - 16 + k * 2, 1, k % 3 ? '#7f8a94' : '#98a3ab'); for (let k = x + 7; k < x + w - 14; k += 15) { r(k, y + 10, 11, 13, '#fff0c8'); r(k + 5, y + 10, 1, 13, c); r(k, y + 16, 11, 1, c); }
        r(x + w / 2 - 9, y + 27, 17, 31, '#f6ecd8'); zh(r, names[i % 5], x + w / 2 - 7, y + 29, '#b8483c', true); x += w;
      }
      for (const o of [150, 560]) { r(o - 1, 4, 2, 24, '#a8794a'); for (let k = 0; k < 5; k++) { const y = 34 + k * 30, w = 26 + k * 4; r(o - w * 0.55, y, w * 1.1, 26, '#d0604a'); for (let m = -1; m < 2; m++) r(o + m * w * 0.34 - 3, y + 5, 6, 13, '#f6e2c0'); for (let j = 0; j < 7; j++) r(o - w * 0.62 - j * 1.6, y - 7 + j, w * 1.24 + j * 3.2, 1, '#6e7a88'); } }
      for (let x = 12; x < W; x += 58) { const y = 162 + q() * 14; r(x + 9, y, 4, 50, '#8a6a62'); disc(r, x + 10, y, 15, '#f4b4c8'); disc(r, x - 2, y + 7, 9, '#f4b4c8'); disc(r, x + 23, y + 6, 10, '#f4b4c8'); disc(r, x + 7, y - 4, 8, '#fbd2de'); }
      veil(r, g, W, 210, '#f6eee4a0');
    }), speed: 0.4, y: 14 },
    { key: 'tpe0', c: canvas(W, 200, r => { const q = rng(33); for (let i = 0; i < 46; i++) r(q() * W, q() * 200, 2, 1, '#f79cba'); }), speed: 0.7, y: 0, drift: 14 },
  ];
  if (t === 'shibuya') return [
    { key: 'tsk1', c: sky(['#3a3c78', '#54468a', '#764f98', '#9c5c9e', '#c26e9c', '#e08898', '#f2a698', '#f8c4a0']), speed: 0, y: 0 },
    { key: 'tcl1', c: clouds('#c98ab4', '#8f6aa8'), speed: 0.05, y: 6, drift: 3 },
    { key: 'tfa1', c: canvas(W, 180, r => { const q = rng(17); for (let x = 0; x < W; x += 24) { const h = 70 + q() * 104, c = q() > 0.5 ? '#8a6ea6' : '#9c7aac'; r(x, 180 - h, 22, h, c); for (let y = 186 - h; y < 176; y += 6) for (let k = x + 3; k < x + 19; k += 5) if (q() > 0.35) r(k, y, 3, 2, q() > 0.6 ? '#ffd9a0' : '#b596c0'); } }), speed: 0.15, y: 44 },
    { key: 'tmi1', c: canvas(W, 214, (r, g) => {
      const q = rng(5), names = ['カラオケ', 'ラーメン', '居酒屋', '薬局', '焼鳥', '喫茶店', '寿司'], cols = ['#ff5fa8', '#4fd8e8', '#ffd04a', '#8fe07a', '#ff8a4a'];
      for (let x = 0, i = 0; x < W; i++) {
        const w = Math.min(W - x, 62 + Math.floor(q() * 40)), h = 110 + q() * 88, y = 214 - h, c = ['#6a5f8e', '#857096', '#5c6a94', '#7a6488'][i % 4], round = i % 5 === 2;
        r(x, y, w, h, c); if (round) for (let k = 0; k < w; k += 3) r(x + k, y - 14, 3, h + 14, ['#a99ab8', '#c4b6cc', '#d6cad8', '#c4b6cc', '#9d8eae'][Math.min(4, Math.floor(k / w * 5))]);
        for (let yy = y + 10; yy < 208; yy += 14) for (let k = x + 5; k < x + w - 22; k += 9) r(k, yy, 7, 8, q() > 0.4 ? '#ffe3a8' : '#8f86ae');
        if (i % 3 === 0) { r(x + 6, y + 14, w - 30, 30, '#2a2448'); const s = cols[i % 5]; r(x + 8, y + 16, w - 34, 26, s); for (let k = 0; k < 5; k++) r(x + 12 + k * 6, y + 36 - q() * 14, 4, 14, '#ffffff90'); }
        const n = names[i % 7], s = cols[(i * 2) % 5], sh = [...n].length * 14 + 4; r(x + w - 19, y + 16, 17, sh + 2, '#241c3c'); r(x + w - 18, y + 17, 15, sh, s); r(x + w - 17, y + 18, 13, sh - 2, '#241c3c'); zh(r, n, x + w - 17, y + 20, s, true); x += w;
      }
      veil(r, g, W, 214, '#e0b4cc9c');
    }), speed: 0.4, y: 10 },
  ];
  if (t === 'tower') return [
    { key: 'tsk2', c: canvas(400, H, (r, g) => { g.drawImage(sky(['#0c1436', '#121c46', '#1a2656', '#243266', '#324074', '#465082', '#5e628e', '#7a7698']), 0, 0); const q = rng(11); for (let i = 0; i < 60; i++) r(q() * 400, q() * 110, 1, 1, q() > 0.7 ? '#fff6cf' : '#a9b4e0'); disc(r, 82, 40, 13, '#fff3c8'); disc(r, 77, 37, 3, '#eadcae'); }), speed: 0, y: 0 },
    { key: 'tcl2', c: clouds('#38447a', '#2a3466'), speed: 0.05, y: 26, drift: 2 },
    { key: 'tfa2', c: canvas(W, 270, r => {
      const q = rng(19); for (let x = 0; x < W; x += 15) { const h = 26 + q() * 40; r(x, 150 - h, 14, h + 120, '#2a3768'); for (let y = 154 - h; y < 150; y += 5) for (let k = x + 2; k < x + 12; k += 4) if (q() > 0.6) r(k, y, 1, 2, '#c8b078'); }
      for (let i = 0; i < 124; i++) { const w = i < 30 ? 0.7 : 1.4 + (i - 30) * 0.05; r(600 - w, 26 + i, w * 2, 1, '#5a78b4'); } r(594, 74, 12, 5, '#8ab0e0'); r(596, 60, 8, 3, '#8ab0e0');
      r(0, 150, W, 120, '#1e2a56'); for (let i = 0; i < 200; i++) r(q() * W, 152 + q() * 110, 3 + q() * 9, 1, q() > 0.6 ? '#8a7f86' : '#33427a');
      for (const o of [160, 420]) { for (const x of [0, 110]) { r(o + x, 104, 4, 62, '#5a689c'); } for (let x = -40; x < 154; x++) { const d = x < 0 ? (x + 40) / 40 : x > 114 ? (154 - x) / 40 : Math.abs(x - 57) / 57; r(o + x, 148 - d * d * 42, 1, 1, '#66759f'); if (x % 8 === 0) r(o + x, 148 - d * d * 42, 1, d * d * 42 + 2, '#3c4a80'); } r(o - 40, 150, 194, 2, '#2f3c70'); }
    }), speed: 0.1, y: 0 },
    { key: 'tmi2', c: canvas(W, 170, r => { const q = rng(23); for (let x = 0; x < W;) { const w = Math.min(W - x, 30 + q() * 26), h = 116 + q() * 50, y = 170 - h; r(x, y, w, h, q() > 0.5 ? '#1c2750' : '#202c58'); for (let yy = y + 6; yy < 166; yy += 9) for (let k = x + 4; k < x + w - 5; k += 7) if (q() > 0.62) r(k, yy, 4, 4, q() > 0.4 ? '#8a7650' : '#4a5a8c'); r(x + w / 2, y - 8, 1, 8, '#1c2750'); x += w; } }), speed: 0.35, y: 120 },
  ];
  return [{ key: 'tmt', c: canvas(400, H, (r, g) => {
    r(0, 0, 400, H, '#d6d8d4'); for (let y = 0; y < H; y += 8) for (let x = 0; x < 400; x += 12) r(x + (y % 16 ? 6 : 0), y, 11, 7, '#e2e4de');
    for (const x of [40, 240]) { r(x, 46, 110, 34, '#fafaf4'); disc(r, x + 18, 63, 11, '#ee9a3a'); disc(r, x + 18, 63, 7, '#fafaf4'); r(x + 15, 58, 7, 2, '#4a4a58'); r(x + 15, 58, 2, 9, '#4a4a58'); r(x + 15, 66, 7, 2, '#4a4a58'); r(x + 20, 63, 2, 4, '#4a4a58'); zh(r, '銀座線', x + 40, 57, '#4a4a58'); }
    for (let x = 0; x < 400; x += 200) { r(x + 190, 0, 10, H, '#b9bec4'); r(x + 190, 0, 3, H, '#c8ccd0'); } g.fillStyle = '#e0e4e070'; g.fillRect(0, 0, 400, H);
  }), speed: 0.5, y: 0 }];
}
