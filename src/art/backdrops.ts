import { canvas, disc, latin, Rect, rng, zh } from './px';
import { ZoneTheme } from '../sim/types';
import { tkBackdrop } from './tokyo';
import { nyBackdrop } from './newyork';
import { ldBackdrop } from './london';
import { bjBackdrop } from './beijing';
import { paBackdrop } from './paris';

export interface Layer { key: string; c: HTMLCanvasElement; speed: number; y: number; drift?: number; }
const W = 800, H = 224;

export function sky(stops: string[]) {
  return canvas(400, H, (r, g) => {
    const n = stops.length, band = H / n;
    stops.forEach((c, i) => {
      r(0, i * band, 400, band + 1, c);
      if (i) { g.fillStyle = stops[i - 1]; for (let y = 0; y < 6; y++) for (let x = (y % 2); x < 400; x += y < 3 ? 2 : 4) g.fillRect(x, Math.round(i * band) + y, 1, 1); }
    });
  });
}
export function clouds(c: string, c2: string) {
  return canvas(W, 100, r => { const q = rng(9); for (let i = 0; i < 9; i++) { const x = i * 88 + q() * 30, y = 14 + q() * 62, w = 34 + q() * 40; r(x, y, w, 5, c); r(x + 7, y - 4, w * 0.55, 4, c); r(x - 6, y + 4, w + 14, 3, c2); } });
}
/** Hong Kong Island: recognisable towers in front of the Peak ridge. */
function island(p: { hill: string; far: string; a: string; b: string; lit: string; edge: string; water?: string[] }, base: number, hh: number) {
  return canvas(W, hh, (r, g) => {
    const q = rng(4);
    for (let x = 0; x < W; x++) { const h = 62 + Math.sin(x / 127.4) * 22 + Math.sin(x / 42.4) * 7 + Math.sin(x / 25.5) * 3; r(x, base - h, 1, h, p.hill); }
    for (let x = 0; x < W; x += 13) { const h = 26 + q() * 40; r(x, base - h, 11, h, p.far); }
    const tower = (x: number, w: number, h: number, c: string) => {
      r(x, base - h, w, h, c); r(x, base - h, 1, h, p.edge);
      for (let y = base - h + 4; y < base - 3; y += 5) for (let k = x + 3; k < x + w - 2; k += 4) if (q() > 0.42) r(k, y, 2, 2, p.lit);
    };
    for (let x = 4; x < W - 20; x += 21 + q() * 9) tower(x, 13 + q() * 8, 34 + q() * 44, q() > 0.5 ? p.a : p.b);
    for (const o of [0, 400]) {
      let x = o + 40; // tall harbourfront tower with a claw-like crown
      tower(x, 24, 118, p.a); tower(x + 3, 18, 128, p.a); for (let i = 0; i < 5; i++) r(x + 3 + i * 4, base - 136 + Math.abs(i - 2) * 2, 2, 9, p.edge);
      x = o + 128; // faceted glass tower with twin masts
      r(x, base - 78, 26, 78, p.b); for (let i = 0; i < 26; i++) { r(x + i, base - 78 - i * 0.9, 1, i * 0.9 + 1, p.b); } r(x + 13, base - 114, 13, 36, p.b);
      for (let k = 0; k < 3; k++) for (let i = 0; i < 26; i++) { r(x + i, base - 26 - k * 26 + i, 1, 1, p.edge); r(x + i, base - k * 26 - i, 1, 1, p.edge); }
      r(x, base - 78, 1, 78, p.edge); r(x + 25, base - 114, 1, 114, p.edge); r(x + 16, base - 134, 1, 20, p.edge); r(x + 22, base - 134, 1, 20, p.edge);
      x = o + 226; // tower with a stepped pyramid and mast
      tower(x, 26, 100, p.a); for (let i = 0; i < 12; i++) r(x + i, base - 100 - i, 26 - i * 2, 1, p.lit); r(x + 12, base - 136, 2, 26, p.edge);
      x = o + 186; // low, winged convention hall on the water
      for (let i = 0; i < 62; i++) { const h = 13 + Math.sin(i / 62 * 3.1) * 9 + (i > 30 ? 3 : 0); r(x + i, base - h, 1, h, p.edge); r(x + i, base - h + 5, 1, 4, p.b); }
      x = o + 316; // ribbed bank headquarters
      tower(x, 30, 66, p.b); for (let y = 0; y < 3; y++) { for (let i = 0; i < 15; i++) { r(x + i, base - 60 + y * 20 + i / 2, 1, 1, '#d2343c'); r(x + 29 - i, base - 60 + y * 20 + i / 2, 1, 1, '#d2343c'); } }
    }
    // Veil the skyline so it stays behind the playable platforms
    g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 0.34; r(0, 0, W, base, p.hill); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    if (p.water) {
      const wh = hh - base; p.water.forEach((c, i) => r(0, base + (i * wh) / p.water!.length, W, wh / p.water!.length + 1, c));
      for (let i = 0; i < 260; i++) r(q() * W, base + 2 + q() * (wh - 4), 4 + q() * 14, 1, q() > 0.6 ? p.lit : p.edge);
    }
  });
}
function tenements() {
  return canvas(W, 210, (r, g) => {
    const q = rng(21), walls = ['#c98f86', '#b9a58a', '#8fa9a0', '#c7a06d', '#a98aa0', '#9fb0b8'];
    const names = ['麻雀', '涼茶', '酒樓', '冰室', '大押', '粥麵', '金行', '藥房', '士多'], cols = ['#ff5d6c', '#35d6a0', '#ffd04a', '#ff8a4a', '#58c8f0'];
    let x = 0, i = 0;
    while (x < W) {
      const w = Math.min(W - x, 58 + Math.floor(q() * 40)), h = 105 + q() * 70, y = 210 - h, c = walls[i % walls.length];
      r(x, y, w, h, c); r(x, y, w, 3, '#e6d5c0'); r(x + w - 3, y, 3, h, '#00000030'); r(x + 8, y - 8, 12, 8, '#7d7480'); r(x + w - 20, y - 14, 1, 14, '#5d5566'); r(x + w - 24, y - 11, 9, 1, '#5d5566');
      for (let yy = y + 11; yy < 205; yy += 19) { for (let xx = x + 6; xx < x + w - 14; xx += 17) {
        const lit = q() > 0.55; r(xx, yy, 11, 10, '#5a4a5c'); r(xx + 1, yy + 1, 9, 8, lit ? '#ffe3a0' : '#7c93a8'); r(xx + 5, yy + 1, 1, 8, '#5a4a5c');
        if (q() > 0.6) { r(xx + 1, yy + 10, 8, 5, '#e4e0d8'); r(xx + 3, yy + 11, 4, 3, '#9a98a0'); } else if (q() > 0.7) for (let k = 0; k < 3; k++) r(xx + k * 4, yy + 11, 3, 5, ['#e8695a', '#f3efe2', '#4c8ed6'][k]);
      } r(x, yy + 16, w, 1, '#00000022'); }
      const col = cols[i % cols.length], sx = x + w - 17, sy = y + 26 + q() * 22; r(sx - 2, sy - 2, 18, 34, '#2a2036'); r(sx - 1, sy - 1, 16, 32, col); r(sx, sy, 14, 30, '#2a2036'); zh(r, names[i % names.length], sx + 1, sy + 2, col, true);
      x += w; i++;
    }
    g.globalCompositeOperation = 'source-atop'; r(0, 0, W, 210, '#f6dcc0a8'); // evening haze keeps the street in front readable
  });
}
export function backdrop(t: ZoneTheme): Layer[] {
  if (t === 'street') return [
    { key: 'sk0', c: sky(['#4d8fb8', '#6ba9c4', '#93c1c6', '#bcd3c0', '#e6d9b0', '#f6cf9a', '#f8bf88', '#f5b07c']), speed: 0, y: 0 },
    { key: 'cl0', c: clouds('#fbeed4', '#f2cfae'), speed: 0.05, y: 6, drift: 3 },
    { key: 'fa0', c: canvas(W, 170, r => { const q = rng(3); for (let x = 0; x < W; x += 22) { const h = 70 + q() * 90, c = q() > 0.5 ? '#9fb3b8' : '#afbab2'; r(x, 170 - h, 20, h, c); for (let y = 170 - h + 6; y < 165; y += 7) for (let k = x + 3; k < x + 17; k += 5) r(k, y, 3, 3, q() > 0.7 ? '#f8e4b0' : '#8aa0a8'); } }), speed: 0.15, y: 54 },
    { key: 'mi0', c: tenements(), speed: 0.4, y: 14 },
  ];
  if (t === 'harbour') return [
    { key: 'sk1', c: canvas(400, H, (r, g) => { g.drawImage(sky(['#3c4f86', '#6a5f96', '#a06c96', '#d47e84', '#f29a6e', '#fcbb66', '#fdd37c', '#fddf96']), 0, 0); disc(r, 290, 122, 17, '#fff0b8'); }), speed: 0, y: 0 },
    { key: 'cl1', c: clouds('#f7b08e', '#c97f92'), speed: 0.05, y: 10, drift: 3 },
    { key: 'is1', c: island({ hill: '#7b6a92', far: '#8a7197', a: '#5b5a86', b: '#4a6388', lit: '#ffd98a', edge: '#f4b79a', water: ['#e09a7a', '#b87f86', '#7d7391', '#456b90', '#2f6489'] }, 150, 224), speed: 0.12, y: 0 },
  ];
  if (t === 'peak') return [
    { key: 'sk2', c: canvas(400, H, (r, g) => { g.drawImage(sky(['#101a3e', '#152450', '#1c3162', '#264072', '#345080', '#4a628c', '#637596', '#7f8a9e']), 0, 0); const q = rng(6); for (let i = 0; i < 70; i++) r(q() * 400, q() * 120, 1, 1, q() > 0.7 ? '#fff6cf' : '#a9bbe0'); disc(r, 318, 38, 14, '#fff3c8'); disc(r, 313, 35, 3, '#eadcae'); disc(r, 324, 43, 2, '#eadcae'); }), speed: 0, y: 0 },
    { key: 'cl2', c: clouds('#3d5480', '#30466f'), speed: 0.05, y: 30, drift: 2 },
    { key: 'is2', c: island({ hill: '#1f3558', far: '#29426a', a: '#233a66', b: '#1c4a6c', lit: '#ffd27a', edge: '#6fd0d8', water: ['#1d3c62', '#1a3557', '#172e4d', '#142843'] }, 160, 260), speed: 0.1, y: 0 },
    { key: 'tr2', c: canvas(W, 150, r => { const q = rng(12); for (let x = -10; x < W; x += 15) { const y = 22 + Math.sin(x / 63.66) * 10 + q() * 10, c = q() > 0.5 ? '#173f43' : '#1b4a48'; disc(r, x + 6, y, 12, c); r(x - 8, y, 30, 150, '#143739'); } for (let i = 0; i < 60; i++) disc(r, q() * W, 44 + q() * 90, 6, '#17403f'); }), speed: 0.35, y: 156 },
  ];
  if (t === 'brooklyn' || t === 'times' || t === 'empire' || t === 'clark') return nyBackdrop(t);
  if (t === 'notting' || t === 'westminster' || t === 'thames' || t === 'tube') return ldBackdrop(t);
  if (t === 'hutong' || t === 'palace' || t === 'greatwall' || t === 'bjsubway') return bjBackdrop(t);
  if (t === 'montmartre' || t === 'seine' || t === 'eiffel' || t === 'metro12') return paBackdrop(t);
  if (t !== 'metro') return tkBackdrop(t);
  return [{ key: 'mt', c: mongKokStation(), speed: 0.5, y: 0 }];
}
/** Mong Kok station: red mosaic walls, grey pillars, bilingual name signs and glass platform doors. */
function mongKokStation() {
  return canvas(400, H, (r, g) => {
    const q = rng(27), reds = ['#c23a2c', '#b93226', '#cb4636', '#ae2c22'];
    r(0, 0, 400, H, '#d8a49a'); for (let y = 0; y < H; y += 5) for (let x = 0; x < 400; x += 5) r(x, y, 4, 4, reds[Math.floor(q() * 4)]);
    // Station name set straight on the tiles
    zh(r, '旺角', 38, 38, '#ffffff', false, 3); latin(r, 'Mong', 124, 34, '#ffffff', 2); latin(r, 'Kok', 124, 56, '#ffffff', 2);
    // Platform doors: silver frames and glass, train windows glimpsed behind
    r(212, 48, 152, 146, '#aeb4ba'); r(212, 48, 152, 22, '#3c4048'); zh(r, '旺角', 220, 53, '#ffffff'); latin(r, 'Mong', 250, 53, '#ffffff'); latin(r, 'Kok', 282, 53, '#ffffff');
    for (let k = 0; k < 5; k++) { if (k < 4) r(316 + k * 10, 58, 7, 2, '#ff6a52'); r(312 + k * 10, 57, 4, 4, k === 2 ? '#ffd23c' : '#ffffff'); } // line map, this stop lit
    for (let k = 0; k < 4; k++) { const x = 215 + k * 37; r(x, 74, 34, 120, '#b9d3d8'); r(x + 5, 92, 24, 34, '#e8eef0'); r(x + 7, 94, 20, 30, '#7f98a6'); if (k % 2) { r(x + 16, 74, 2, 120, '#8c949c'); r(x + 12, 128, 3, 9, '#d8432f'); r(x + 19, 128, 3, 9, '#d8432f'); } else for (let j = 0; j < 14; j++) r(x + j, 150 - j, 4, 1, '#d6e6e8'); }
    // Grey pillars with the name running down
    for (const x of [184, 372]) { r(x, 0, 22, H, '#8f9398'); r(x, 0, 4, H, '#a9adb1'); r(x + 3, 84, 16, 34, '#3c4048'); zh(r, '旺角', x + 5, 87, '#ffffff', true); }
    g.fillStyle = '#efe4de74'; g.fillRect(0, 0, 400, H); // pale, so only real platforms stand out
  });
}
