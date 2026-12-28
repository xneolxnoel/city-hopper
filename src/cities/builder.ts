import { BlockContent, CityDef, EnemyKind, G, ROWS, T, TS, VehicleKind, Visual } from '../sim/types';

/** Level authoring helpers. `h` always means tiles above street level (0 = standing on the street). */
export class CityBuilder {
  d: CityDef;
  constructor(meta: Pick<CityDef, 'id' | 'name' | 'zh' | 'time' | 'cols' | 'mainCols'>) {
    this.d = { ...meta, grid: new Uint8Array(meta.cols * ROWS), contents: {}, skin: {}, zones: [], platforms: [], enemies: [], items: [], visuals: [], decor: [], warps: [], vents: [], checkpoints: [], start: { x: 40, y: G * TS }, goal: { x: 0, top: 0, base: 0, door: 0 } };
  }
  set(cx: number, cy: number, t: number) { this.d.grid[cy * this.d.cols + cx] = t; }
  ground(x0: number, x1: number, h = 0) { for (let x = x0; x <= x1; x++) for (let y = G - h; y < ROWS; y++) this.set(x, y, T.GROUND); }
  liquid(x0: number, x1: number, t: number) { for (let x = x0; x <= x1; x++) for (let y = G; y < ROWS; y++) this.set(x, y, t); }
  crates(x: number, n: number, h = 0) { for (let i = 0; i < n; i++) this.set(x, G - 1 - h - i, T.CRATE); }
  brick(x0: number, x1: number, h: number) { for (let x = x0; x <= x1; x++) this.set(x, G - 1 - h, T.BRICK); }
  packet(x: number, h: number, c: BlockContent = 'coin') { this.set(x, G - 1 - h, T.PACKET); this.d.contents[`${x},${G - 1 - h}`] = c; }
  coins(x0: number, x1: number, h: number) { for (let x = x0; x <= x1; x++) this.set(x, G - 1 - h, T.COIN); }
  ledge(kind: Visual['kind'], x: number, w: number, h: number, text?: string, color?: string) {
    for (let i = 0; i < w; i++) this.set(x + i, G - 1 - h, T.ONEWAY);
    this.d.visuals.push({ kind, col: x, row: G - 1 - h, w, text, color });
  }
  /** Trampoline: standing surface one tile above `h`, throws you about eight tiles up. */
  bounce(x: number, w: number, h = 0) { for (let i = 0; i < w; i++) this.set(x + i, G - 1 - h, T.BOUNCE); }
  /** Conveyor blocks at height `h`; dir 1 carries you right, -1 left. */
  belt(x0: number, x1: number, h: number, dir: 1 | -1) { for (let x = x0; x <= x1; x++) this.set(x, G - 1 - h, dir > 0 ? T.BELT_R : T.BELT_L); }
  vent(x: number, w: number, h: number, top: number) { this.d.vents.push({ x: x * TS, w: w * TS, y: (G - h) * TS, top: (G - top) * TS }); }
  /** A solid slab, `top` tiles above the street and `thick` tiles deep, with open space beneath. */
  slab(x0: number, x1: number, top: number, thick = 1) { for (let x = x0; x <= x1; x++) for (let i = 0; i < thick; i++) this.set(x, G - top + i, T.GROUND); }
  /** Closed underground room: walls two tiles thick around x0..x1, ceiling down to row `roof`. */
  room(x0: number, x1: number, roof: number) { this.ground(x0 - 2, x1 + 2); for (let y = 0; y < ROWS; y++) for (let x = x0 - 2; x <= x1 + 2; x++) if (y <= roof || x < x0 || x > x1) this.set(x, y, T.GROUND); }
  enemy(kind: EnemyKind, x: number, h = 0) { this.d.enemies.push({ kind, x: x * TS, y: (G - h) * TS }); }
  /** `top` is the height of the surface you stand on, in tiles above the street. */
  vehicle(kind: VehicleKind, x: number, w: number, top: number, o: { mode?: 'loop' | 'sink' | 'ride'; dx?: number; dy?: number; period?: number; phase?: number } = {}) {
    this.d.platforms.push({ kind, x: x * TS, y: (G - top) * TS, w: w * TS, mode: o.mode ?? 'loop', dx: (o.dx ?? 0) * TS, dy: -(o.dy ?? 0) * TS, period: o.period ?? 5, phase: o.phase ?? 0 });
  }
  postcard(x: number, h: number) { this.d.items.push({ kind: 'postcard', x: x * TS + 1, y: (G - h) * TS - 1 }); }
  decor(key: string, x: number, h = 0) { this.d.decor.push({ key, x: x * TS, y: (G - h) * TS }); }
  checkpoint(x: number, h = 0, border = false) { this.d.checkpoints.push({ border, x: x * TS, y: (G - h) * TS }); }
}
