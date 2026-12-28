import { backdrop } from './backdrops';
import { canvas, disc, INK, Rect, rng } from './px';
import { decor, hero, vehicle } from './sprites';
import { CityDef, ZoneTheme } from '../sim/types';

/* Pictures for the story pages, 200x125, shown at whole-pixel edges by CSS. */
const W = 200, H = 125;
/** Popo: grey bun, round glasses, plum cardigan. Faces left. */
function popo() {
  return canvas(22, 32, r => {
    r(6, 27, 4, 4, '#4a4f6e'); r(12, 27, 4, 4, '#4a4f6e'); r(5, 15, 12, 13, '#8a4f7d'); r(10, 15, 2, 13, '#f0e2c8'); r(5, 25, 12, 2, '#6d3c64'); r(3, 17, 3, 7, '#a0608f'); r(2, 23, 3, 2, '#f3bd8f');
    r(6, 6, 10, 9, '#f3bd8f'); r(6, 3, 11, 4, '#c9ced8'); r(14, 5, 3, 7, '#c9ced8'); r(15, 1, 5, 5, '#dfe3ea'); r(6, 9, 3, 3, '#ffffff'); r(10, 9, 3, 3, '#ffffff'); r(7, 10, 1, 1, INK); r(11, 10, 1, 1, INK); r(9, 10, 1, 1, '#7a5a50'); r(7, 13, 4, 1, '#c0705f'); r(13, 12, 1, 1, '#ec9a86');
  }, INK);
}
const flip = (c: HTMLCanvasElement) => canvas(c.width, c.height, (_, g) => { g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); });
function card(r: Rect, x: number, y: number, w: number, h: number, sky: string, land: string, blank = false) {
  r(x - 1, y - 1, w + 2, h + 2, INK); r(x, y, w, h, '#fdf7e6'); if (blank) { r(x + w - 9, y + 3, 6, 7, '#d8c8a8'); for (let i = 0; i < 3; i++) r(x + 4, y + 8 + i * 6, w * 0.45, 1, '#d8c8a8'); return; }
  r(x + 2, y + 2, w - 4, h - 4, sky); r(x + 2, y + h * 0.6, w - 4, h * 0.4 - 2, land); r(x + w - 8, y + 3, 5, 6, '#d92b35');
}
function backpack(r: Rect, x: number, y: number) { r(x - 1, y - 1, 24, 28, INK); r(x, y, 22, 26, '#f07a35'); r(x, y, 22, 8, '#d9602a'); r(x + 3, y + 13, 16, 10, '#ffa05a'); r(x + 9, y + 6, 4, 5, '#ffd45a'); r(x + 7, y - 4, 8, 3, INK); r(x + 3, y + 13, 16, 1, '#b9502a'); }
const CARDS: [string, string][] = [['#8fd0ec', '#469a4a'], ['#ffb08a', '#29628c'], ['#c9a4e0', '#5b4a86'], ['#ffe09a', '#c96a4a']];

/** Popo's kitchen: wallpaper, a rainy harbour window, a table. */
function room(r: Rect, rain: boolean) {
  r(0, 0, W, H, '#e8cfa6'); for (let x = 0; x < W; x += 12) r(x, 0, 5, 92, '#efd9b4'); r(0, 92, W, 3, '#a8683c'); r(0, 95, W, 30, '#c98a55'); for (let x = 6; x < W; x += 28) r(x, 95, 1, 30, '#b0733f');
  r(22, 14, 62, 50, '#a8683c'); r(26, 18, 54, 42, rain ? '#7f9bb4' : '#ffc98a'); const q = rng(5); for (let x = 26; x < 80; x += 7) { const h = 10 + q() * 20; r(x, 60 - h, 6, h, rain ? '#5f7a94' : '#c97a70'); if (q() > 0.4) r(x + 2, 64 - h, 2, 2, '#ffe9a0'); } if (rain) for (let i = 0; i < 34; i++) r(26 + q() * 53, 18 + q() * 38, 1, 4, '#c4d6e4'); r(52, 18, 2, 42, '#a8683c'); r(20, 63, 66, 4, '#8b5530');
  r(168, 0, 1, 22, INK); r(158, 22, 21, 4, '#c3272b'); r(161, 26, 15, 5, '#fff0b0');
  r(112, 20, 26, 32, '#8b5530'); r(114, 22, 22, 28, '#fff6dc'); r(119, 28, 5, 14, '#8a4f7d'); r(127, 28, 5, 14, '#4a5f86'); disc(r, 121, 27, 3, '#f3bd8f'); disc(r, 129, 27, 3, '#f3bd8f'); // a wedding photo on the wall
}
const table = (r: Rect, x: number, w: number) => { r(x, 88, w, 6, '#8b4f2a'); r(x, 88, w, 2, '#d99d57'); r(x + 5, 94, 5, 26, '#74431f'); r(x + w - 10, 94, 5, 26, '#74431f'); };

function scene(kind: string) {
  return canvas(W, H, (r, g) => {
    const put = (c: HTMLCanvasElement, x: number, foot: number, s = 1) => { g.imageSmoothingEnabled = false; g.drawImage(c, x, foot - c.height * s, c.width * s, c.height * s); };
    if (kind === 'home') { room(r, true); put(hero(true, 'idle'), 60, 121, 1.5); put(popo(), 124, 121, 1.5); backpack(r, 97, 90); return; }
    if (kind === 'table') { room(r, false); put(hero(true, 'throw'), 30, 121, 1.5); put(popo(), 146, 121, 1.5); table(r, 60, 84); for (let i = 0; i < 5; i++) card(r, 64 + i * 15, 77 - (i % 2) * 3, 13, 10, ...CARDS[i % 4]); return; }
    r(0, 0, W, H, '#c98a55'); for (let y = 0; y < H; y += 21) { r(0, y, W, 1, '#a8683c'); for (let x = (y % 2) * 40 + 20; x < W; x += 90) r(x, y, 1, 21, '#a8683c'); }
    if (kind === 'cards') { r(17, 19, 72, 88, INK); r(18, 20, 70, 86, '#1fa89a'); r(18, 20, 6, 86, '#157a78'); r(30, 28, 52, 70, '#fff6dc'); for (let i = 0; i < 6; i++) { const x = 34 + (i % 2) * 24, y = 32 + Math.floor(i / 2) * 22; r(x, y, 20, 18, '#d8c8a8'); r(x + 1, y + 1, 18, 16, '#fbeed0'); } [[104, 18], [146, 26], [100, 66], [144, 74]].forEach(([x, y], i) => card(r, x, y, 40, 30, ...CARDS[i])); return; }
    card(r, 46, 24, 108, 74, '', '', true); r(140, 96, 34, 4, INK); r(141, 97, 28, 2, '#ffd45a'); r(168, 97, 5, 2, '#f3bd8f'); // a blank card and a pencil
  });
}

/** Where each card's picture looks: how far the scenery is scrolled, and a landmark with its left edge. */
const VIEW: Record<string, [number, string?, number?]> = {
  street: [0, 'shop0', 50], harbour: [300, 'clock', 140], peak: [200, 'peakTower', 40], metro: [0, 'train:metro', 34],
  asakusa: [0, 'stall0', 60], shibuya: [0, 'dog', 90], tower: [0, 'tokyoTower', 50], subway: [0, 'train:train', 34],
  brooklyn: [0, 'stoop0', 60], times: [0, 'timesSq', 50], empire: [0, 'empireState', 50], clark: [0, 'train:nytrain', 34],
  notting: [0, 'terrace0', 52], westminster: [0, 'bigBen', 120], thames: [0, 'bridgeTower', 60], tube: [0, 'train:tubetrain', 34],
  hutong: [0, 'gate0', 60], palace: [0, 'hall', 40], greatwall: [0, 'watchtower', 60], bjsubway: [0, 'train:bjtrain', 34],
  montmartre: [0, 'moulin', 46], seine: [900, 'notreDame', -4], eiffel: [5200, 'eiffelTower', 34], metro12: [40, 'train:metro12', 34],
};
/** A picture postcard made from the game's own scenery. */
export function cardArt(city: CityDef, theme: ZoneTheme) {
  return canvas(W, H, (r, g) => {
    const [ox, key, dx = 60] = VIEW[theme] ?? [0], foot = H - 5;
    for (const l of backdrop(theme)) { const w = l.c.width, x = -((ox * l.speed) % w), y = l.y - (224 - 32 - foot); for (let k = x; k < W; k += w) g.drawImage(l.c, Math.round(k), Math.round(y)); }
    if (key) { const d = key.startsWith('train:') ? vehicle(key.slice(6), 144).c : decor(key, city.id); g.drawImage(d, dx, foot - d.height); }
    r(0, foot, W, 5, '#8c7d72'); r(0, foot, W, 1, '#efe2c8');
  });
}
export const storyArt = (kind: string, city: CityDef) => {
  if (kind !== 'leave') return scene(kind);
  const c = cardArt(city, 'street'), g = c.getContext('2d')!, p = hero(true, 'run0'); g.imageSmoothingEnabled = false; g.drawImage(p, 20, H - 5 - 45, 30, 45); const o = flip(popo()); g.drawImage(o, 160, H - 5 - 32); return c;
};
