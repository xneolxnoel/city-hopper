import { canvas, disc, INK, latin, Rect, rng, textW, zh } from './px';
import { Visual, ZoneTheme } from '../sim/types';
import { tkDecor, tkSprite, tkVehicle, tkVisual } from './tokyo';
import { nyDecor, nySprite, nyVehicle, nyVisual } from './newyork';
import { ldDecor, ldSprite, ldVehicle, ldVisual } from './london';
import { paDecor, paSprite, paVehicle, paVisual } from './paris';
import { bjDecor, bjSprite, bjVehicle, bjVisual } from './beijing';

const SKIN = '#f3bd8f', HAIR = '#3a2430', HAT = '#ffd04a', HAT2 = '#e0a020', COAT = '#1fa89a', COAT2 = '#157a78', BAG = '#f07a35', BAG2 = '#b9502a', LEG = '#34406e', SHOE = '#f4f1e6';
export type Pose = 'idle' | 'run0' | 'run1' | 'run2' | 'jump' | 'skid' | 'throw' | 'dead';
export const POSES: Pose[] = ['idle', 'run0', 'run1', 'run2', 'jump', 'skid', 'throw', 'dead'];

/** Pip, the traveller. Faces right. Small is 18x18, big is 20x30; feet sit on the last row but one. */
export function hero(big: boolean, pose: Pose) {
  const W = big ? 20 : 18, H = big ? 30 : 18;
  return canvas(W, H, r => {
    const o = big ? 1 : 0, f = H - 1; // f: floor line
    const legs = (ax: number, ay: number, bx: number, by: number) => {
      const l = big ? 6 : 3;
      for (const [x, y] of [[ax, ay], [bx, by]]) { r(x, f - l - y, 3, l - 1, LEG); r(x, f - 2 - y, 4, 2, SHOE); }
    };
    if (pose === 'idle' || pose === 'throw') legs(6 + o, 0, 10 + o, 0);
    if (pose === 'run0') legs(4 + o, 1, 12 + o, 0);
    if (pose === 'run1') legs(7 + o, 0, 9 + o, 1);
    if (pose === 'run2') legs(11 + o, 1, 5 + o, 0);
    if (pose === 'jump') legs(5 + o, 0, 11 + o, 2);
    if (pose === 'skid') legs(10 + o, 0, 13 + o, 0);
    if (pose === 'dead') { r(3, f - 3, 4, 3, SHOE); r(12, f - 3, 4, 3, SHOE); }
    const t = big ? f - 14 : f - 7, th = big ? 9 : 5, bob = pose === 'run1' ? -1 : 0, y = t + bob;
    r(3, y, 4, th - (big ? 1 : 0), BAG); r(3, y + th - 3, 4, 1, BAG2); if (big) { r(2, y + 2, 2, 4, BAG2); r(4, y - 2, 3, 2, '#cfe8e0'); }
    r(6 + o, y, 7, th, COAT); r(6 + o, y + th - 1, 7, 1, COAT2); r(8 + o, y, 1, th, BAG2);
    if (pose === 'jump') { r(12 + o, y - 3, 2, 4, COAT); r(12 + o, y - 5, 2, 2, SKIN); }
    else if (pose === 'throw') { r(12 + o, y + 1, 4, 2, COAT); r(16 + o, y + 1, 2, 2, SKIN); }
    else if (pose === 'dead') { r(2, y - 3, 2, 3, SKIN); r(14, y - 3, 2, 3, SKIN); }
    else { const s = pose === 'run0' ? 2 : pose === 'run2' ? -2 : 0; r(9 + o + s, y + 1, 2, big ? 5 : 3, COAT2); r(9 + o + s, y + (big ? 6 : 3), 2, 1 + o, SKIN); }
    const hy = y - (big ? 9 : 7), hh = big ? 9 : 7;
    r(5 + o, hy + 2, 9, hh - 2, SKIN); r(4 + o, hy + 3, 3, hh - 4, HAIR); r(6 + o, hy + 3, 2, 1, HAIR);
    r(6 + o, hy - (big ? 2 : 1), 7, 3 + o, HAT); r(4 + o, hy + 2, 12, 1, HAT); r(6 + o, hy + 1, 7, 1, HAT2);
    if (pose === 'dead') { r(8, hy + 4, 1, 1, INK); r(12, hy + 4, 1, 1, INK); r(9, hy + 6, 3, 1, INK); }
    else { r(11 + o, hy + 4, 1, 2, INK); r(14 + o, hy + 4, 1, 1, SKIN); if (big) r(11 + o, hy + 7, 3, 1, '#c9805f'); }
  }, INK);
}

export function enemy(kind: string, frame: number) {
  const tk = tkSprite(kind, frame) ?? nySprite(kind, frame) ?? ldSprite(kind, frame) ?? bjSprite(kind, frame) ?? paSprite(kind, frame); if (tk) return tk;
  if (kind === 'pigeon') return canvas(18, 17, r => {
    const s = frame === 2; if (s) { r(2, 12, 14, 3, '#8790a8'); r(3, 11, 5, 2, '#4f9c88'); r(4, 12, 1, 1, '#fff'); r(1, 13, 2, 1, '#f0a03c'); return; }
    r(6, 7, 10, 6, '#8790a8'); r(8, 6, 6, 1, '#a5adc2'); r(14, 8, 3, 3, '#5d6580'); r(8, 9, 6, 2, '#5d6580'); r(9, 11, 5, 1, '#c8cedc');
    r(4, 6, 4, 4, '#4f9c88'); r(4, 9, 3, 2, '#9b6fae'); r(3, 2, 5, 5, '#6b7490'); r(1, 5, 2, 1, '#f0a03c'); r(3, 4, 2, 2, '#ffe27a'); r(3, 4, 1, 2, '#c3272b'); r(3, 3, 3, 1, INK);
    r(frame ? 7 : 8, 13, 1, 2, '#e8695a'); r(frame ? 12 : 11, 13, 1, 2, '#e8695a'); r(frame ? 5 : 7, 15, 3, 1, '#e8695a'); r(frame ? 12 : 10, 15, 3, 1, '#e8695a');
  }, INK);
  if (kind === 'kite') return canvas(24, 18, r => {
    if (frame === 2) { r(3, 9, 18, 3, '#7a4c2c'); return; }
    r(5, 8, 13, 4, '#7a4c2c'); r(3, 7, 4, 4, '#a5703f'); r(1, 9, 2, 1, '#f0b040'); r(4, 8, 1, 1, INK); r(17, 9, 5, 1, '#5b3620'); r(18, 11, 4, 1, '#5b3620');
    if (frame === 0) { r(9, 2, 7, 6, '#8d5a34'); r(12, 1, 6, 3, '#5b3620'); r(11, 5, 3, 2, '#d9b27c'); } else { r(9, 11, 7, 4, '#8d5a34'); r(12, 13, 6, 3, '#5b3620'); }
  }, INK);
  if (kind === 'basket') return canvas(19, 18, r => {
    const closed = frame >= 2, y = closed ? 4 : 2;
    r(2, y + 6, 15, 7, '#d9a24e'); r(2, y + 8, 15, 1, '#a86f2c'); r(2, y + 11, 15, 1, '#a86f2c'); r(2, y + 12, 15, 1, '#8b5722'); for (let i = 0; i < 4; i++) r(4 + i * 4 - (frame === 3 ? 2 : 0), y + 6, 1, 6, '#b88238');
    if (closed) { r(1, y + 3, 17, 3, '#edc67a'); r(1, y + 5, 17, 1, '#a86f2c'); r(8, y + 1, 3, 2, '#a86f2c'); }
    else { r(4, y + 3, 11, 3, '#fff6e2'); r(5, y + 2, 9, 1, '#fff6e2'); r(5, y + 3, 2, 2, INK); r(10, y + 3, 2, 2, INK); r(1, y - 1, 16, 2, '#edc67a'); r(1, y, 16, 1, '#a86f2c'); r(frame ? 3 : 5, 15, 4, 2, '#c3392f'); r(frame ? 12 : 10, 15, 4, 2, '#c3392f'); }
  }, INK);
  return canvas(24, 22, r => { // trolley
    const q = frame === 2; const y = q ? 8 : 0;
    r(3, 16, 17, 2, '#4c8ed6'); r(20, y + 4, 2, 13 - y, '#9fb0c6'); r(18, y + 3, 4, 2, '#9fb0c6');
    r(4, y + 6, 13, 10 - y, '#d8a566'); r(9, y + 6, 3, 10 - y, '#efcf9a'); if (!q) { r(6, 1, 9, 5, '#c58d4c'); r(9, 1, 3, 5, '#efcf9a'); }
    r(5, y + 8, 3, 3, '#fff'); r(5, y + 9, 2, 2, INK); r(5, y + 7, 4, 1, INK);
    for (const x of [5, 15]) { r(x, 18, 4, 3, '#3a3a4e'); r(x + (frame ? 1 : 2), 19, 1, 1, '#d6dbe6'); }
  }, INK);
}

export function item(kind: string, frame = 0) {
  const tk = tkSprite(kind, frame) ?? nySprite(kind, frame) ?? ldSprite(kind, frame) ?? bjSprite(kind, frame) ?? paSprite(kind, frame); if (tk) return tk;
  if (kind === 'coin') { const w = [10, 7, 3, 7][frame]; return canvas(14, 14, r => { const x = 7 - w / 2; r(x, 3, w, 8, '#f6c945'); if (w > 5) { r(x + 1, 2, w - 2, 10, '#f6c945'); r(x + 2, 4, w - 4, 6, '#fff0a8'); r(6, 5, 2, 4, '#c98a1c'); } else r(x, 2, w, 10, '#ffe27a'); }, '#7a4a12'); }
  return canvas(18, 18, r => {
    if (kind === 'tart') { r(3, 6, 12, 3, '#ffc93c'); r(4, 5, 10, 1, '#ffdd70'); r(6, 6, 4, 1, '#fff3bf'); r(2, 8, 14, 3, '#e0973f'); r(4, 11, 10, 3, '#c57a2c'); for (let i = 0; i < 4; i++) r(4 + i * 3, 9, 1, 5, '#a55f1e'); r(5, 10, 1, 2, INK); r(12, 10, 1, 2, INK); }
    if (kind === 'tea') { r(4, 5, 10, 10, '#fbf6ea'); r(5, 6, 8, 3, '#c98a55'); r(4, 11, 10, 2, '#c3392f'); r(14, 7, 2, 1, '#fbf6ea'); r(15, 8, 1, 4, '#fbf6ea'); r(14, 12, 2, 1, '#fbf6ea'); r(6, 2, 1, 2, '#fff'); r(10, 1, 1, 3, '#fff'); }
    if (kind === 'fishball') { r(8, 1, 1, 16, '#c99a5b'); disc(r, 8, 4, 2, '#f2b84a'); disc(r, 8, 9, 2, '#f2b84a'); disc(r, 8, 13, 2, '#e09a35'); r(7, 3, 1, 1, '#fff3c4'); r(7, 8, 1, 1, '#fff3c4'); }
    if (kind === 'ball') { disc(r, 8, 8, 3, '#f2b84a'); r(7, 6, 2, 1, '#fff3c4'); }
    if (kind === 'postcard') { r(2, 4, 14, 10, '#fdf7e6'); r(3, 5, 7, 8, '#ff9a6a'); r(3, 9, 7, 4, '#29628c'); r(5, 7, 1, 4, '#fff'); r(7, 6, 1, 5, '#fff'); r(12, 5, 3, 3, '#c3392f'); r(11, 10, 4, 1, '#9aa'); r(11, 12, 4, 1, '#9aa'); }
  }, INK);
}

export function belt(frame: number) { return canvas(16, 16, r => { r(0, 0, 16, 16, INK); r(0, 0, 16, 2, '#fff6dc'); r(0, 2, 16, 8, '#4a5878'); for (let i = -1; i < 3; i++) for (let k = 0; k < 4; k++) { const x = i * 8 + frame * 2 + k; for (const y of [2 + k, 9 - k]) if (x >= 0 && x < 16) r(x, y, 2, 1, '#ffd23c'); } r(0, 11, 16, 3, '#6d7a9a'); r(3, 11, 3, 3, '#aab6d0'); r(11, 11, 3, 3, '#aab6d0'); }); }
export function trampoline() { return canvas(16, 16, r => { r(0, 0, 16, 9, INK); r(0, 0, 16, 2, '#fff6dc'); for (let i = 0; i < 4; i++) r(i * 4, 2, 4, 5, i % 2 ? '#fff6dc' : '#e2452f'); for (const x of [2, 11]) { r(x, 9, 3, 7, INK); r(x + 1, 9, 1, 7, '#aab6d0'); } for (let i = 0; i < 3; i++) r(5 + (i % 2), 10 + i * 2, 5, 1, '#5a6478'); }); }
export function puff() { return canvas(16, 14, r => { disc(r, 7, 7, 5, '#a9bccd'); disc(r, 3, 8, 2, '#a9bccd'); disc(r, 12, 7, 2, '#a9bccd'); disc(r, 7, 6, 4, '#ffffff'); disc(r, 10, 6, 2, '#ffffff'); }); }
export function grate(w: number) { return canvas(w, 5, r => { r(0, 0, w, 5, INK); r(0, 0, w, 1, '#fff6dc'); for (let x = 2; x < w - 2; x += 4) r(x, 1, 2, 3, '#8892a8'); }); }
export function block(kind: 'brick' | 'packet' | 'packet2' | 'used' | 'shard') {
  if (kind === 'shard') return canvas(6, 6, r => { r(0, 0, 6, 6, '#8f3d38'); r(0, 0, 5, 5, '#d8705c'); });
  return canvas(16, 16, r => {
    if (kind === 'brick') { r(0, 0, 16, 16, '#7c3236'); for (let y = 0; y < 4; y++) for (let x = -1; x < 2; x++) { const o = y % 2 ? 4 : 0; r(x * 8 + o, y * 4, 7, 3, '#cf6a57'); r(x * 8 + o, y * 4, 7, 1, '#e88f76'); } r(0, 0, 16, 2, '#ffe2b0'); }
    else if (kind === 'used') { r(0, 0, 16, 16, INK); r(1, 1, 14, 14, '#8a7a78'); r(1, 1, 14, 1, '#a89a96'); r(3, 3, 1, 1, INK); r(12, 3, 1, 1, INK); r(3, 12, 1, 1, INK); r(12, 12, 1, 1, INK); }
    else { r(0, 0, 16, 16, '#6e0f1c'); r(1, 1, 14, 14, kind === 'packet2' ? '#f0484a' : '#d92b35'); r(1, 1, 14, 1, '#ff8a7a'); for (let i = 0; i < 4; i++) { r(3 + i, 1 + i, 1, 1, '#ffd45a'); r(12 - i, 1 + i, 1, 1, '#ffd45a'); } r(5, 6, 6, 6, '#ffd45a'); r(6, 5, 4, 8, '#ffd45a'); r(7, 8, 2, 2, '#b3202b'); r(7, 13, 2, 1, '#ffd45a'); }
  });
}

/** One 16px-high strip: per theme, 4 top variants, 4 fill variants, plus crate/water/road tiles. */
export const TILE = { crate: 192, water0: 193, water1: 194, deep: 195, road: 196, road2: 197 };
export const THEMES: ZoneTheme[] = ['street', 'harbour', 'peak', 'metro', 'asakusa', 'shibuya', 'tower', 'subway', 'brooklyn', 'times', 'empire', 'clark', 'notting', 'westminster', 'thames', 'tube', 'hutong', 'palace', 'greatwall', 'bjsubway', 'montmartre', 'seine', 'eiffel', 'metro12'];
export function tileset() {
  return canvas(16 * 200, 16, r => {
    const pal: Record<ZoneTheme, string[]> = { street: ['#d9cdb8', '#b9a98f', '#8c7d72', '#75675f', '#5f534f'], harbour: ['#d8b27a', '#a9793f', '#80552f', '#6e4729', '#553620'], peak: ['#7fcf5c', '#469a4a', '#8a6a4d', '#75573f', '#5c4334'], metro: ['#f0ead8', '#d2343c', '#a39092', '#948184', '#7a686d'], asakusa: ['#e6dfd0', '#c2b8a6', '#a59c94', '#8f8780', '#756e6a'], shibuya: ['#d6dbe6', '#aab2c6', '#7d7f98', '#6d6f88', '#575a74'], tower: ['#dfe6f2', '#9aa6c4', '#39436c', '#323b62', '#2a3256'], subway: ['#f4efe0', '#e08a2c', '#9a9ca2', '#878a92', '#6e7179'], brooklyn: ['#dcd3c6', '#b5a898', '#9a8478', '#87736a', '#6d5c56'], times: ['#cfd3e2', '#9ea4bd', '#6f7090', '#606180', '#4b4c68'], empire: ['#f3e3d2', '#c9a994', '#8a5f58', '#7a524e', '#633f40'], clark: ['#f2eee2', '#2f7d5a', '#8f9298', '#7e8188', '#686b72'], notting: ['#e4dcd0', '#bcb0a4', '#9c8c84', '#8a7a74', '#70625e'], westminster: ['#ece2c8', '#c4b490', '#a89878', '#968668', '#7a6c54'], thames: ['#ecdcd4', '#c0aca8', '#8c8090', '#7a7082', '#625a6c'], tube: ['#f4eede', '#4a6cae', '#a4745c', '#946650', '#7c5342'], hutong: ['#dcdedc', '#b0b4b4', '#8f979e', '#7f878f', '#69717a'], palace: ['#fbf6ea', '#d8ccb4', '#b84c40', '#a44038', '#84302e'], greatwall: ['#eee0c0', '#c4b08a', '#a08c6e', '#8e7a5e', '#72604a'], bjsubway: ['#f2f2ec', '#3f69b4', '#9aa4b0', '#8a94a0', '#727c88'], montmartre: ['#e8dcc4', '#beb096', '#a09488', '#8e8278', '#746a62'], seine: ['#f2e6cc', '#ccb894', '#b8a488', '#a49076', '#86745e'], eiffel: ['#f6dcc0', '#cc9674', '#7c5058', '#6c444e', '#54343e'], metro12: ['#f4f2ea', '#4f9a7c', '#a8a89c', '#96968a', '#7c7c72'] };
    THEMES.forEach((th, ti) => {
      const [a, b, c, d, e] = pal[th], rand = rng(ti * 77 + 5);
      for (let v = 0; v < 4; v++) {
        const x = (ti * 8 + v) * 16, fx = (ti * 8 + v + 4) * 16;
        for (const X of [x, fx]) {
          r(X, 0, 16, 16, c);
          if (['street', 'metro', 'asakusa', 'shibuya', 'subway', 'brooklyn', 'times', 'clark', 'notting', 'thames', 'hutong', 'greatwall', 'bjsubway', 'montmartre', 'seine', 'metro12'].includes(th)) { r(X, 7, 16, 1, e); r(X, 15, 16, 1, e); r(X + (v % 2 ? 4 : 11), 0, 1, 7, e); r(X + (v % 2 ? 12 : 3), 8, 1, 7, e); r(X, 8, 16, 1, d); }
          if (th === 'tower') { r(X, 15, 16, 1, e); r(X, 0, 1, 16, d); for (const k of [3, 10]) { const lit = (v + (k > 5 ? 1 : 0) + (X === fx ? 1 : 0)) % 3 === 0; r(X + k, 7, 4, 6, lit ? '#f2c878' : '#4d5a8a'); } }
          if (th === 'empire') { for (let y = 3; y < 16; y += 4) { r(X, y, 16, 1, e); for (let k = y % 8 === 3 ? 2 : 6; k < 16; k += 8) r(X + k, y - 3, 1, 3, e); } if (v % 2 === (X === fx ? 1 : 0)) { r(X + 5, 6, 6, 9, '#f6d9a8'); r(X + 5, 6, 6, 1, e); r(X + 5, 10, 6, 1, e); } }
          if (th === 'westminster') { r(X, 15, 16, 1, e); for (const k of [2, 10]) { r(X + k, 6, 4, 8, d); r(X + k, 6, 4, 1, e); r(X + k, 6, 1, 8, e); } }
          if (th === 'palace') { r(X, 15, 16, 1, d); if (v % 2) r(X + 6, 8, 5, 1, d); if (X === fx && v === 2) r(X + 2, 4, 6, 1, d); }
          if (th === 'tube') for (let i = 0; i < 6; i++) r(X + rand() * 13, rand() * 14, 2 + rand() * 3, 2, rand() > 0.5 ? d : e);
          if (th === 'eiffel') { r(X, 15, 16, 1, '#b87a68'); r(X, 6, 16, 1, '#b87a68'); for (let i = 0; i < 8; i++) { r(X + i * 2, 7 + i, 2, 1, '#a46a5e'); r(X + i * 2, 14 - i, 2, 1, '#a46a5e'); } }
          if (th === 'harbour') { r(X, 5, 16, 1, e); r(X, 11, 16, 1, e); r(X + v * 4, 6, 1, 5, e); r(X + 15, 0, 1, 16, d); }
          if (th === 'peak') for (let i = 0; i < 7; i++) r(X + rand() * 14, rand() * 14, 2 + rand() * 3, 2, rand() > 0.5 ? d : e);
        }
        r(x, 0, 16, 5, a); r(x, 5, 16, 1, INK + '55'); r(x, 4, 16, 1, b);
        if (th === 'street' || th === 'asakusa' || th === 'shibuya' || th === 'brooklyn' || th === 'times' || th === 'notting' || th === 'westminster' || th === 'thames' || th === 'hutong' || th === 'montmartre' || th === 'seine' || th === 'eiffel') r(x + 15, 0, 1, 4, b);
        if (th === 'harbour') { r(x + 7, 0, 1, 4, b); r(x + 15, 0, 1, 4, b); r(x + 3, 1, 1, 1, '#6e4729'); }
        if (th === 'metro' || th === 'subway' || th === 'clark' || th === 'tube' || th === 'bjsubway' || th === 'metro12') { r(x, 2, 16, 2, '#ffd23c'); r(x + 3, 2, 1, 2, '#c79a12'); r(x + 11, 2, 1, 2, '#c79a12'); r(x, 4, 16, 1, '#8b8f9a'); }
        if (th === 'greatwall') { r(x + 7, 0, 1, 4, b); r(x + 14, 0, 1, 4, b); } if (th === 'palace') { r(x, 5, 16, 1, '#8a3430'); for (let k = 0; k < 4; k++) r(x + k * 4, 6, 3, 3, '#e8a838'); }
        if (th === 'peak') { r(x, 3, 16, 2, b); for (let i = 0; i < 5; i++) r(x + ((i * 3 + v) % 16), 5, 2, 1 + ((i + v) % 3), b); r(x + v * 3, 0, 2, 1, '#b6f07e'); }
      }
    });
    let x = TILE.crate * 16; r(x, 0, 16, 16, '#6b431f'); r(x + 1, 1, 14, 14, '#c98d4a'); r(x, 0, 16, 2, '#ffe2b0'); r(x, 15, 16, 1, INK); r(x, 2, 1, 14, INK); r(x + 15, 2, 1, 14, INK); r(x + 1, 13, 14, 2, '#a66f35'); for (let i = 0; i < 10; i++) r(x + 3 + i, 12 - i, 2, 1, '#8b5a2a'); r(x + 1, 3, 2, 10, '#d99d57'); r(x + 13, 3, 2, 10, '#a66f35');
    for (let k = 0; k < 2; k++) { x = (TILE.water0 + k) * 16; r(x, 8, 16, 8, '#1f6f94'); r(x, 7, 16, 1, '#8fe3e6'); r(x + (k ? 8 : 0), 6, 7, 1, '#d8fbf4'); r(x + (k ? 2 : 9), 11, 5, 1, '#4fb2c4'); r(x + (k ? 9 : 3), 14, 4, 1, '#3a90ab'); }
    x = TILE.deep * 16; r(x, 0, 16, 16, '#1a5b80'); r(x + 2, 4, 5, 1, '#2f7f9f'); r(x + 9, 11, 5, 1, '#2f7f9f');
    x = TILE.road * 16; r(x, 9, 16, 7, '#3a3b4c'); r(x, 9, 16, 1, '#6a6c80');
    x = TILE.road2 * 16; r(x, 0, 16, 16, '#3a3b4c'); r(x + 3, 5, 9, 2, '#ffd23c'); r(x, 13, 16, 1, '#26273a');
  });
}

export function visual(v: Visual) {
  if (v.kind === 'torii') return tkVisual(v);
  if (v.kind === 'shed') return nyVisual(v);
  if (v.kind === 'awning' || v.kind === 'walkway') return ldVisual(v);
  if (v.kind === 'eave' || v.kind === 'goldeave') return bjVisual(v);
  if (v.kind === 'gallery' || v.kind === 'iron') return paVisual(v);
  const w = v.w * 16;
  if (v.kind === 'sign') return canvas(w + 4, 26, r => {
    r(2, 0, w, 4, '#e8ecf4'); r(2, 3, w, 1, '#8892a8'); r(4, 4, w - 4, 19, '#20182e'); r(4, 4, w - 4, 1, v.color!); r(4, 22, w - 4, 1, v.color!); r(4, 4, 1, 19, v.color!); r(w - 1, 4, 1, 19, v.color!);
    zh(r, v.text!, Math.round((w + 4 - textW(v.text!)) / 2), 7, v.color!);
  }, INK);
  if (v.kind === 'bamboo') return canvas(w + 4, 70, r => {
    for (let x = 4; x < w; x += 22) { r(x, 8, 2, 62, '#c9ab70'); for (let y = 14; y < 70; y += 13) r(x, y, 2, 1, '#a08653'); }
    r(0, 0, w + 4, 8, INK); r(1, 0, w + 2, 2, '#fff0b8'); r(1, 2, w + 2, 4, '#e0a93a'); for (let x = 6; x < w; x += 12) r(x, 0, 2, 6, '#2f7d4a');
  });
  return canvas(w + 2, 24, r => { r(1, 0, w, 5, '#e8553f'); r(1, 0, w, 1, '#ffa48c'); r(3, 5, w - 4, 13, '#f3efe2'); r(3, 9, w - 4, 4, '#e8553f'); r(6, 18, w - 10, 4, '#566'); }, INK);
}

export function vehicle(kind: string, w: number): { c: HTMLCanvasElement; oy: number } {
  const tk = tkVehicle(kind, w) ?? nyVehicle(kind, w) ?? ldVehicle(kind, w) ?? bjVehicle(kind, w) ?? paVehicle(kind, w); if (tk) return tk;
  if (kind === 'tram') return { oy: 0, c: canvas(w, 60, r => {
    r(0, 0, w, 3, '#eef5e6'); r(2, 3, w - 4, 51, '#1c8a5c'); r(2, 3, w - 4, 3, '#126844'); r(2, 27, w - 4, 5, '#f4ead0'); zh(r, '電車', w / 2 - 12, 37, '#f4ead0');
    for (let x = 5; x < w - 10; x += 12) { r(x, 9, 9, 13, '#ffe9a6'); r(x, 9, 9, 3, '#fff8dc'); r(x, 16, 9, 1, '#126844'); } r(5, 36, 9, 18, '#cfeee8'); r(w - 14, 36, 9, 18, '#cfeee8');
    r(0, 52, w, 3, '#0e5136'); r(12, 55, 9, 5, '#2b2b3c'); r(w - 21, 55, 9, 5, '#2b2b3c');
  }) };
  if (kind === 'minibus') return { oy: 0, c: canvas(w, 46, r => {
    r(2, 0, w - 4, 4, '#2b9a5f'); r(0, 4, w, 34, '#f6efd9'); r(0, 4, w, 2, '#1d7044'); r(3, 9, 11, 14, '#a8dfe6'); for (let x = 18; x < w - 8; x += 12) { r(x, 9, 9, 11, '#a8dfe6'); r(x, 9, 9, 3, '#dff6f4'); }
    r(0, 26, w, 3, '#2b9a5f'); r(0, 30, 3, 4, '#ffd23c'); r(w - 3, 30, 3, 4, '#d92b35'); for (const x of [9, w - 19]) { r(x, 34, 11, 11, '#2b2b3c'); r(x + 3, 37, 5, 5, '#b8bfce'); }
  }, INK) };
  if (kind === 'ferry') return { oy: 26, c: canvas(w, 62, r => {
    r(w / 2 - 5, 4, 10, 22, '#f4efdf'); r(w / 2 - 5, 8, 10, 6, '#1c7a50'); r(w / 2 - 7, 3, 14, 3, '#28283a'); r(12, 10, 1, 16, '#dde'); r(13, 11, 7, 5, '#d92b35'); r(w - 14, 10, 1, 16, '#dde');
    r(0, 26, w, 3, '#e8f1e4'); r(4, 29, w - 8, 13, '#fbf7ea'); for (let x = 8; x < w - 10; x += 10) r(x, 31, 7, 7, '#5fb3c6'); r(2, 41, w - 4, 2, '#d2b36a'); r(0, 43, w, 12, '#1c7a50'); r(2, 55, w - 4, 4, '#135638'); r(5, 59, w - 10, 3, '#0e4028'); r(4, 46, w - 8, 1, '#f4efdf'); for (let x = 10; x < w - 8; x += 12) r(x, 49, 3, 3, '#f4efdf');
  }) };
  if (kind === 'junk') return { oy: 62, c: canvas(w, 84, r => {
    r(w / 2, 0, 2, 64, '#6b431f');
    const sail = (x: number, y: number, sw: number, h: number) => { for (let i = 0; i < h; i++) { const k = Math.sin((i / h) * 2.2 + 0.5) * 5; r(x - k, y + i, sw + k, 1, i % 9 === 0 ? '#7c1f24' : i % 9 < 3 ? '#e05344' : '#c93d38'); } };
    sail(w / 2 - 16, 4, 27, 52); sail(6, 22, 9, 34);
    r(0, 62, w, 4, '#e0a860'); r(0, 65, w, 1, '#7a4a22'); r(2, 66, w - 4, 8, '#9a5f2e'); r(5, 74, w - 10, 6, '#74431f'); r(4, 69, w - 8, 1, '#d99d57');
  }) };
  if (kind === 'sampan') return { oy: 0, c: canvas(w, 16, r => { r(0, 0, w, 4, '#e5b06a'); r(0, 3, w, 1, '#7a4a22'); r(3, 4, w - 6, 6, '#a5692f'); r(7, 10, w - 14, 4, '#7a4a22'); r(8, 6, 5, 4, '#2b2b3c'); r(w - 13, 6, 5, 4, '#2b2b3c'); }) };
  return { oy: 0, c: canvas(w, 34, r => { r(0, 0, w, 4, '#f4ead0'); r(1, 4, w - 2, 26, '#b3282f'); r(1, 4, w - 2, 2, '#7a1720'); r(1, 21, w - 2, 2, '#f0c04a'); for (let x = 5; x < w - 10; x += 12) { r(x, 8, 9, 10, '#ffe9a6'); r(x, 8, 9, 3, '#fff8dc'); } r(8, 30, 9, 4, '#2b2b3c'); r(w - 17, 30, 9, 4, '#2b2b3c'); }) };
}

/** Scenery anchored by its bottom-left corner. */
export function decor(key: string, city = ''): HTMLCanvasElement {
  const own = city === 'tokyo' ? tkDecor(key) : city === 'new-york' ? nyDecor(key) : city === 'london' ? ldDecor(key) : city === 'beijing' ? bjDecor(key) : city === 'paris' ? paDecor(key) : undefined; if (own) return own;
  if (key.startsWith('shop')) {
    const k = +key[4], names = ['茶餐廳', '藥房', '金行', '燒味'], cs = ['#2f8f7a', '#d9574a', '#c23a46', '#d58a2e'], sg = ['#f7f1dc', '#1f7a4c', '#ffd45a', '#c3392f'], tx = ['#c3392f', '#ffffff', '#a01c28', '#ffe9a6'];
    return canvas(100, 62, (r, g) => {
      r(0, 16, 100, 46, '#6c5a63'); r(0, 0, 100, 17, '#3d3344'); r(2, 1, 96, 15, sg[k]); zh(r, names[k], 50 - [...names[k]].length * 7, 3, tx[k]);
      r(4, 28, 92, 34, '#ffdf9a'); r(4, 28, 92, 3, '#fff3cf'); r(4, 54, 58, 8, '#8d6b58');
      for (let i = 0; i < 7; i++) { const x = 8 + i * 8; if (k === 0) { r(x, 46, 6, 8, i % 2 ? '#e8a13c' : '#fff6e2'); r(x, 38, 5, 4, '#c97b3a'); } if (k === 1) for (let y = 34; y < 52; y += 6) r(x, y, 5, 5, ['#4c8ed6', '#e8695a', '#5cb87a', '#f3efe2'][(i + y) % 4]); if (k === 2) { r(x, 40, 4, 12, '#f0b429'); r(x + 1, 36, 2, 4, '#f6d264'); } if (k === 3) { r(x + 2, 33, 1, 4, '#555'); r(x, 37, 5, 11, '#a8401f'); r(x + 1, 38, 1, 8, '#d9743c'); } }
      r(68, 32, 24, 30, '#54434e'); r(70, 34, 20, 28, '#a9d8d4'); r(79, 34, 2, 28, '#54434e');
      for (let i = 0; i < 13; i++) { r(-2 + i * 8, 17, 8, 9, i % 2 ? '#f7f1e0' : cs[k]); r(-1 + i * 8, 26, 6, 2, i % 2 ? '#d8cfb8' : cs[k]); }
      g.globalCompositeOperation = 'source-atop'; r(0, 0, 100, 62, '#f3dcc478');
    });
  }
  switch (key) {
    case 'lamp': return canvas(20, 90, r => { r(4, 6, 3, 84, '#b3aeb0'); r(4, 4, 13, 2, '#b3aeb0'); r(12, 6, 7, 3, '#fff2b0'); r(2, 84, 7, 6, '#a39ea2'); });
    case 'lampPeak': return canvas(16, 60, r => { r(7, 14, 2, 46, '#2d3346'); r(4, 4, 8, 10, '#ffe08a'); r(5, 6, 6, 6, '#fff8d8'); r(3, 2, 10, 2, '#2d3346'); r(5, 0, 6, 2, '#2d3346'); r(5, 55, 6, 5, '#2d3346'); });
    case 'metroIn': case 'metroOut': return canvas(48, 74, (r, g) => {
      r(4, 12, 40, 62, '#aeb6c6'); r(7, 28, 34, 46, '#4a4d66'); for (let i = 0; i < 7; i++) r(9 + i * 2, 38 + i * 5, 32 - i * 2, 2, '#5d617c'); r(8, 14, 32, 14, '#1f3f8a');
      if (key === 'metroIn') { zh(r, '地鐵', 12, 15, '#fff'); r(20, 61, 8, 5, '#ffd23c'); for (let i = 0; i < 6; i++) r(18 + i, 66 + i, 12 - i * 2, 1, '#ffd23c'); } else zh(r, '出口', 12, 15, '#ffd23c');
      if (key === 'metroOut') { g.globalCompositeOperation = 'source-atop'; r(0, 0, 48, 74, '#f3dcc478'); }
    });
    case 'clock': return canvas(34, 128, r => { r(4, 34, 26, 94, '#b5533c'); for (let y = 40; y < 128; y += 12) r(4, y, 26, 2, '#e9d9b8'); r(4, 34, 4, 94, '#e9d9b8'); r(26, 34, 4, 94, '#e9d9b8'); r(2, 32, 30, 4, '#f3e8cc'); disc(r, 17, 48, 8, '#e9d9b8'); disc(r, 17, 48, 6, '#fffbe8'); r(17, 43, 1, 6, INK); r(17, 48, 4, 1, INK); r(8, 18, 18, 14, '#e9d9b8'); r(11, 21, 3, 11, '#6b4350'); r(16, 21, 3, 11, '#6b4350'); r(21, 21, 3, 11, '#6b4350'); r(10, 12, 14, 6, '#cdbd98'); r(13, 7, 8, 5, '#cdbd98'); r(16, 0, 2, 8, '#8d8272'); for (let y = 66; y < 118; y += 14) r(14, y, 6, 8, '#5a3040'); });
    case 'bollard': return canvas(12, 14, r => { r(3, 4, 6, 10, '#4a5268'); r(1, 1, 10, 4, '#6c768f'); r(2, 1, 8, 1, '#a7b0c4'); });
    case 'tree': return canvas(48, 66, r => { r(21, 36, 6, 30, '#5b4030'); r(16, 60, 4, 6, '#5b4030'); r(28, 58, 4, 8, '#5b4030'); disc(r, 23, 20, 17, '#1f6b4a'); disc(r, 11, 30, 10, '#1f6b4a'); disc(r, 36, 29, 10, '#1f6b4a'); disc(r, 20, 15, 11, '#2f8a55'); disc(r, 35, 25, 6, '#2f8a55'); disc(r, 10, 27, 6, '#2f8a55'); disc(r, 17, 11, 5, '#58b25e'); });
    case 'terminus': return canvas(96, 66, r => { r(0, 14, 96, 6, '#7a1720'); r(6, 8, 84, 6, '#b3282f'); r(6, 20, 5, 46, '#ead9b4'); r(85, 20, 5, 46, '#ead9b4'); r(45, 20, 5, 46, '#ead9b4'); r(11, 34, 74, 32, '#3c2a35'); r(15, 38, 26, 20, '#ffdf9a'); r(54, 38, 26, 20, '#ffdf9a'); r(30, 0, 36, 16, '#f7f1dc'); zh(r, '山頂', 35, 2, '#b3282f'); });
    case 'bench': return canvas(40, 14, r => { r(0, 5, 40, 3, '#aab9bd'); r(4, 8, 3, 6, '#a0afb4'); r(33, 8, 3, 6, '#a0afb4'); });
    case 'escalator': return canvas(80, 84, (r, g) => { r(30, 0, 42, 84, '#7f8ba0'); for (let i = 0; i < 12; i++) { if (i < 9) r(30 + i * 4, 78 - i * 6, 42 - i * 4, 6, i % 2 ? '#949fb3' : '#8b96ab'); } if (city === 'tokyo') { r(34, 4, 34, 14, '#1f3f8a'); zh(r, '出口', 38, 5, '#ffd23c'); } else { r(32, 3, 38, 28, '#3c4048'); zh(r, '出口', 38, 4, '#ffffff'); latin(r, 'Exit', 38, 17, '#ffffff'); } g.globalCompositeOperation = 'source-atop'; r(0, 0, 80, 84, '#d6dfdc70'); });
    default: return canvas(132, 104, r => { // Peak lookout: a raised crescent on legs
      for (const x of [30, 48, 78, 96]) r(x, 56, 7, 48, '#aab4c8'); r(50, 58, 32, 46, '#5b6a8c'); r(55, 64, 22, 14, '#ffe08a'); r(58, 82, 16, 22, '#ffd98a'); r(65, 82, 2, 22, '#5b6a8c');
      for (let y = 0; y < 34; y++) { const k = Math.sqrt(1 - (y / 34) ** 2), w = 26 + k * 38; r(66 - w, 24 + y, w * 2, 1, y < 4 ? '#eef3fb' : '#c3cde0'); }
      for (let y = 0; y < 14; y++) { const w = 48 - y * y * 0.24; if (y < 13) r(66 - w, 24 + y - 6, w * 2, 1, '#00000000'); }
      for (let x = 14; x < 118; x += 9) r(x, 32, 6, 7, '#ffe08a'); for (let x = 24; x < 108; x += 9) r(x, 43, 6, 6, '#ffcf6a');
      r(2, 16, 10, 12, '#c3cde0'); r(120, 16, 10, 12, '#c3cde0'); r(2, 16, 10, 2, '#eef3fb'); r(120, 16, 10, 2, '#eef3fb');
    });
  }
}
export function flag() { return canvas(26, 18, r => { r(1, 1, 24, 15, '#1fa89a'); r(1, 1, 24, 2, '#5fd8c4'); r(8, 4, 9, 9, '#fff6dc'); r(10, 6, 5, 5, '#f07a35'); r(11, 7, 3, 3, '#fff6dc'); }, INK); }
export function lantern(lit: boolean) { return canvas(20, 48, r => { r(9, 0, 2, 48, '#5b3a2a'); r(3, 4, 14, 2, '#5b3a2a'); r(5, 8, 10, 14, lit ? '#ff4a3c' : '#7d6f78'); r(3, 11, 14, 8, lit ? '#ff4a3c' : '#7d6f78'); r(7, 9, 2, 12, lit ? '#ffb27a' : '#a0929a'); r(7, 7, 6, 2, '#e8b440'); r(7, 21, 6, 2, '#e8b440'); r(9, 23, 1, 5, '#e8b440'); }, INK); }
