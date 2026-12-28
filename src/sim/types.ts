export const TS = 16;
export const ROWS = 26;
/** Row whose top edge is street level. */
export const G = 24;
export const VIEW_W = 400;
export const VIEW_H = 224;

export const T = { EMPTY: 0, GROUND: 1, BRICK: 2, PACKET: 3, USED: 4, CRATE: 5, ONEWAY: 6, BOUNCE: 7, WATER: 8, ROAD: 9, COIN: 10, BELT_R: 11, BELT_L: 12, CRUMBLE: 13, GLOW_A: 14, GLOW_B: 15 } as const;

export type ItemKind = 'tart' | 'tea' | 'fishball' | 'postcard';
export type BlockContent = 'coin' | 'tart' | 'tea' | 'fishball';
export type EnemyKind = 'pigeon' | 'kite' | 'basket' | 'trolley';
export type VehicleKind = 'tram' | 'minibus' | 'ferry' | 'junk' | 'sampan' | 'peaktram' | 'yakata' | 'bus' | 'taxi' | 'train' | 'metro' | 'gondola' | 'nyferry' | 'cab' | 'citybus' | 'tourbus' | 'nytrain' | 'ddbus' | 'blackcab' | 'riverboat' | 'horse' | 'capsule' | 'lift' | 'bascule' | 'tubetrain' | 'dragonhead' | 'dragon' | 'dragontail' | 'lotus' | 'lakeboat' | 'cablecar' | 'bjtrain' | 'balloon' | 'peniche' | 'metro12';
export type ZoneTheme = 'street' | 'harbour' | 'peak' | 'metro' | 'asakusa' | 'shibuya' | 'tower' | 'subway' | 'brooklyn' | 'times' | 'empire' | 'clark' | 'notting' | 'westminster' | 'thames' | 'tube' | 'hutong' | 'palace' | 'greatwall' | 'bjsubway' | 'montmartre' | 'seine' | 'eiffel' | 'metro12';

export interface PlatformDef {
  kind: VehicleKind; x: number; y: number; w: number;
  /** 'loop' eases between (x,y) and (x+dx,y+dy); 'sink' drops under weight; 'ride' departs once boarded; 'wheel' circles clockwise around (x,y) at radius dx; 'float' rises by dy under your weight and sinks back when you leave. */
  mode: 'loop' | 'sink' | 'ride' | 'wheel' | 'float';
  dx: number; dy: number; period: number; phase: number;
}
export interface Visual { kind: 'sign' | 'bamboo' | 'torii' | 'shed' | 'buoy' | 'awning' | 'walkway' | 'eave' | 'goldeave' | 'gallery' | 'iron'; col: number; row: number; w: number; text?: string; color?: string; }
export interface Decor { key: string; x: number; y: number; }
export interface Zone { theme: ZoneTheme; x0: number; x1: number; name: string; zh: string; }
/** Street steam that lifts you to `top`; it never stops. */
export interface Vent { x: number; w: number; y: number; top: number; }
export interface Warp { x: number; w: number; y: number; toX: number; toY: number; auto: boolean; }
export interface CityDef {
  id: string; name: string; zh: string; time: number; cols: number;
  /** Main route width in columns; anything past it is a bonus area. */
  mainCols: number;
  grid: Uint8Array;
  /** Art swapped in for this city, keyed by the gameplay name (pigeon, tart, packet...). */
  skin: Record<string, string>;
  contents: Record<string, BlockContent>;
  zones: Zone[]; platforms: PlatformDef[];
  enemies: { kind: EnemyKind; x: number; y: number }[];
  items: { kind: ItemKind; x: number; y: number }[];
  visuals: Visual[]; decor: Decor[]; warps: Warp[]; vents: Vent[];
  checkpoints: { x: number; y: number; border: boolean }[];
  start: { x: number; y: number };
  goal: { x: number; top: number; base: number; door: number };
}
/** Blinking lamps: A and B take turns, with a short overlap so you can cross. Returns steps left alight, or 0 when dark. */
export const glow = (t: number, tick: number) => { const n = (tick + (t === T.GLOW_B ? 130 : 0)) % 260; return n < 170 ? 170 - n : 0; };
export interface Input { left: boolean; right: boolean; down: boolean; jump: boolean; run: boolean; }
export interface GameEvent { t: string; x: number; y: number; v?: number; }
