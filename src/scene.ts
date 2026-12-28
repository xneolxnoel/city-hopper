import Phaser from 'phaser';
import { CityDef, G, GameEvent, glow, Input, ROWS, T, TS, VIEW_H, VIEW_W, Zone } from './sim/types';
import { Mode, World } from './sim/world';
import { Difficulty, LEVELS } from './sim/difficulty';
import { backdrop } from './art/backdrops';
import * as S from './art/sprites';
import { stone } from './art/beijing';
import { glowTile } from './art/paris';
import { Sound } from './audio';

export const SCALE = 3;
const STEP = 1000 / 60;
type Img = Phaser.GameObjects.Image;
export interface Hooks { /** A postcard was picked up. */ card(index: number): void; hud(s: World['s'], lives: number, zone: Zone): void; popup(text: string, x: number, y: number): void; zone(z: Zone): void; over(): void; clear(s: World['s']): void; }

export class GameScene extends Phaser.Scene {
  world!: World; diff: Difficulty = LEVELS.normal; lives = 3; private floors: number[] = []; private floor = G * TS; running = false; attract = true; manual = false;
  input2: Input = { left: false, right: false, down: false, jump: false, run: false };
  private city!: CityDef; private skin = (k: string) => this.city.skin[k] ?? k; private acc = 0; private map!: Phaser.Tilemaps.TilemapLayer;
  private bgs = new Map<string, { zone: Zone; parts: { o: Phaser.GameObjects.TileSprite; speed: number; y: number; drift: number }[] }>();
  private cells = new Map<string, Img>(); private stones = new Map<string, Img>(); private glows: { t: number; o: Img }[] = []; private halos = new Map<string, Phaser.GameObjects.Rectangle>(); private ents = new Map<number, Img>(); private lanterns: Img[] = []; private flagImg!: Img; private hero!: Img;
  private bits: { o: Img; vx: number; vy: number; t: number; g: number }[] = []; private water: { x: number; y: number }[] = [];
  private sprung = new Map<number, number>(); private zone?: Zone; private camX = 0; private camY = 0; private snap = true; private worldObjs: Phaser.GameObjects.GameObject[] = [];
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  constructor(public hooks: Hooks, public sound2: Sound, private load2: () => CityDef) { super('game'); }
  /** Switches the title screen (and the next game) to another city. */
  setCity(load: () => CityDef) { this.load2 = load; if (!this.city) return; this.bgs.forEach(b => b.parts.forEach(p => p.o.destroy())); this.bgs.clear(); this.city = load(); this.backdrops(); this.toTitle(); }
  private backdrops() {
    this.city.zones.forEach((z, i) => {
      const parts = backdrop(z.theme).map((l, j) => { this.tex(l.key, () => l.c); const o = this.add.tileSprite(0, l.y, VIEW_W, l.c.height, l.key).setOrigin(0, 0).setScrollFactor(0).setDepth(-100 + i * 10 + j); return { o, speed: l.speed, y: l.y, drift: l.drift ?? 0 }; });
      this.bgs.set(z.theme, { zone: z, parts });
    });
  }

  private tex(k: string, c: () => HTMLCanvasElement) { if (!this.textures.exists(k)) this.textures.addCanvas(k, c()); return k; }
  create() {
    this.city = this.load2();
    this.cameras.main.setOrigin(0, 0).setZoom(SCALE).setRoundPixels(true);
    for (const big of [false, true]) for (const p of S.POSES) this.tex(`hero-${big ? 1 : 0}-${p}`, () => S.hero(big, p));
    for (const k of ['pigeon', 'kite', 'basket', 'trolley', 'tanuki', 'crow', 'daruma', 'robot', 'rat', 'gull', 'trash', 'cart', 'fox', 'raven', 'guard', 'teacart', 'palacecat', 'swallow', 'stonelion', 'rickshaw', 'beret', 'gargoyle', 'snail', 'moped']) for (let f = 0; f < 4; f++) this.tex(`${k}-${f}`, () => S.enemy(k, f));
    for (const k of ['tart', 'tea', 'fishball', 'ball', 'postcard', 'onigiri', 'matcha', 'dango', 'dangoball', 'postcardT', 'fuku', 'fuku2', 'pizza', 'coffee', 'bagel', 'minibagel', 'postcardN', 'apple', 'apple2', 'scone', 'cuppa', 'chips', 'chip', 'postcardL', 'crown', 'crown2', 'baozi', 'yoghurt', 'tanghulu', 'haw', 'postcardB', 'jing', 'jing2', 'croissant', 'chocolat', 'macarons', 'macaron', 'postcardP', 'fleur', 'fleur2']) this.tex(k, () => S.item(k));
    for (let f = 0; f < 4; f++) this.tex(`coin-${f}`, () => S.item('coin', f));
    for (const k of ['brick', 'packet', 'packet2', 'used', 'shard'] as const) this.tex(k, () => S.block(k));
    this.tex('lantern0', () => S.lantern(false)); this.tex('lantern1', () => S.lantern(true)); for (const [k, art] of [['signal', 'signal'], ['phone', 'phone'], ['palace', 'palacelamp'], ['gaslamp', 'gaslamp']]) for (const f of [0, 1]) this.tex(`${k}${f}`, () => S.enemy(art, f)); this.tex('stone', stone); for (const a of [0, 1]) for (const lit of [0, 1]) this.tex(`glow-${a}-${lit}`, () => glowTile(a, !!lit)); this.tex('flag', S.flag); this.tex('tiles', S.tileset);
    for (const [k, c] of [['white', '#ffffff'], ['spray', '#a8ecec'], ['dust', '#e8dcc8']]) this.tex(k, () => { const e = document.createElement('canvas'); e.width = e.height = 2; const g = e.getContext('2d')!; g.fillStyle = c; g.fillRect(0, 0, 2, 2); return e; });
    this.tex('bounce', S.trampoline); this.tex('puff', S.puff); this.tex('grate', () => S.grate(32)); for (let f = 0; f < 4; f++) this.tex(`belt-${f}`, () => S.belt(f));
    this.backdrops();
    this.newWorld(); this.hooks.zone(this.zone!);
    this.game.events.emit('booted');
  }

  newWorld(carry?: ConstructorParameters<typeof World>[1]) {
    this.worldObjs.forEach(o => o.destroy()); this.worldObjs = []; this.cells.clear(); this.stones.clear(); this.glows = []; this.halos.clear(); this.ents.clear(); this.lanterns = []; this.bits = []; this.water = []; this.sprung.clear();
    const c = this.city; this.world = new World(c, carry, this.diff); this.floor = G * TS; this.snap = true; this.acc = 0; this.zone = undefined;
    const keep = <O extends Phaser.GameObjects.GameObject>(o: O) => { this.worldObjs.push(o); return o; };
    for (const d of c.decor) { const k = this.tex(`d-${c.id}-${d.key}`, () => S.decor(d.key, c.id)); keep(this.add.image(d.x, d.y, k).setOrigin(0, 1).setDepth(-20)); }
    const tm = this.make.tilemap({ tileWidth: 16, tileHeight: 16, width: c.cols, height: ROWS }); const ts = tm.addTilesetImage('tiles', 'tiles', 16, 16)!; keep(tm.createBlankLayer('m', ts)!.setDepth(0).setCullPadding(30, 20)); this.map = tm.getLayer('m')!.tilemapLayer;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < c.cols; x++) {
      const t = c.grid[y * c.cols + x], z = c.zones.find(q => x >= q.x0 && x <= q.x1) ?? c.zones[c.zones.length - 1], ti = S.THEMES.indexOf(z.theme), up = y ? c.grid[(y - 1) * c.cols + x] : T.GROUND, v = (x * 7 + y * 3) % 4;
      if (t === T.GROUND) this.map.putTileAt(ti * 8 + v + (up === T.GROUND ? 4 : 0), x, y);
      else if (t === T.CRATE) this.map.putTileAt(S.TILE.crate, x, y);
      else if (t === T.WATER) { this.map.putTileAt(y === G ? S.TILE.water0 : S.TILE.deep, x, y); if (y === G) this.water.push({ x, y }); }
      else if (t === T.ROAD) this.map.putTileAt(y === G ? S.TILE.road : S.TILE.road2, x, y);
      if (t === T.BRICK || t === T.PACKET || t === T.CRATE) this.halos.set(`${x},${y}`, keep(this.add.rectangle(x * 16 + 8, y * 16 + 8, 20, 20, 0x1b1a2e).setDepth(-1)));
      if (t === T.CRUMBLE && !this.attract) this.stones.set(`${x},${y}`, keep(this.add.image(x * 16, y * 16, 'stone').setOrigin(0, 0).setDepth(2)));
      if ((t === T.GLOW_A || t === T.GLOW_B) && !this.attract) this.glows.push({ t, o: keep(this.add.image(x * 16, y * 16, `glow-${t === T.GLOW_B ? 1 : 0}-1`).setOrigin(0, 0).setDepth(2)) });
      if ([T.BRICK, T.PACKET, T.COIN, T.BOUNCE, T.BELT_R, T.BELT_L].includes(t as 2)) this.cells.set(`${x},${y}`, keep(this.add.image(x * 16 + 8, y * 16 + 8, t === T.BOUNCE ? 'bounce' : t === T.BELT_R || t === T.BELT_L ? 'belt-0' : t === T.BRICK ? 'brick' : t === T.PACKET ? this.skin('packet') : 'coin-0').setDepth(2).setFlipX(t === T.BELT_L)));
    }
    c.visuals.forEach((v, i) => !this.attract && keep(this.add.image(v.col * 16 - (v.kind === 'buoy' ? 1 : 2), v.row * 16, this.tex(`v-${c.id}-${i}`, () => S.visual(v))).setOrigin(0, 0).setDepth(['bamboo', 'torii', 'shed', 'awning', 'walkway', 'eave', 'goldeave', 'gallery', 'iron'].includes(v.kind) ? -5 : 1)));
    c.checkpoints.forEach((p, i) => this.lanterns.push(keep(this.add.image(p.x, p.y, i <= this.world.s.checkpoint ? this.skin('lantern1') : this.skin('lantern0')).setOrigin(0.5, 1).setDepth(-4).setVisible(this.world.usesCheckpoint(i)))));
    if (!this.attract) for (const v of c.vents) keep(this.add.image(v.x, v.y, 'grate').setOrigin(0, 0).setDepth(3));
    // Surface of the street, water or hillside in each column; -1 over an open drop.
    this.floors = Array.from({ length: c.cols }, (_, x) => { let y = ROWS; while (y > 0 && [T.GROUND, T.WATER, T.ROAD].includes(c.grid[(y - 1) * c.cols + x] as 1)) y--; return y === ROWS ? -1 : y * TS; });
    const g = c.goal; keep(this.add.rectangle(g.x + 1, g.top, 3, g.base - g.top, 0xe8ecf4).setOrigin(0, 0).setDepth(1)); keep(this.add.rectangle(g.x + 4, g.top, 1, g.base - g.top, 0x7f8aa6).setOrigin(0, 0).setDepth(1));
    keep(this.add.rectangle(g.x - 1, g.top - 5, 7, 6, 0xffd04a).setOrigin(0, 0).setDepth(1)); this.flagImg = keep(this.add.image(g.x + 4, g.top + 4, 'flag').setOrigin(0, 0).setDepth(1));
    this.hero = keep(this.add.image(0, 0, 'hero-0-idle').setOrigin(0.5, 1).setDepth(10));
    if (this.attract) { this.cells.forEach(o => o.setVisible(false)); this.halos.forEach((o, k) => { if (this.cells.has(k)) o.setVisible(false); }); }
    this.draw(1);
  }
  start() { this.lives = this.diff.lives; this.attract = false; this.newWorld(); this.running = true; }
  toTitle() { this.attract = true; this.running = false; this.newWorld(); }

  private last = 0;
  update() {
    // Phaser smooths its own delta, which turns low frame rates into slow motion; use real elapsed time.
    const now = performance.now(), dt = now - this.last; this.last = now;
    if (this.manual) return;
    if (this.running) { this.acc += Math.min(dt, 100); while (this.acc >= STEP) { this.acc -= STEP; this.tick(); if (!this.running) break; } }
    this.draw(this.running ? this.acc / STEP : 1);
  }
  advance(ms: number) { this.manual = true; for (let i = 0; i < Math.max(1, Math.round(ms / STEP)); i++) if (this.running) this.tick(); this.draw(1); }

  private tick() {
    const w = this.world; w.step(this.input2);
    for (const e of w.events) this.onEvent(e); w.events.length = 0;
    if (w.s.extraLives) { this.lives += w.s.extraLives; w.s.extraLives = 0; }
    for (const b of this.bits) { b.t -= 1 / 60; b.vy += b.g / 60; b.o.x += b.vx / 60; b.o.y += b.vy / 60; if (b.t <= 0) b.o.destroy(); }
    this.bits = this.bits.filter(b => b.t > 0);
    if (w.s.mode === ('dead' as Mode)) {
      this.lives--;
      if (this.lives <= 0) { this.running = false; this.hooks.over(); return; }
      const s = w.s; this.newWorld({ score: s.score, coins: s.coins, checkpoint: s.checkpoint, postcards: s.postcards }); this.sound2.resume();
    } else if (w.s.mode === 'clear') { this.running = false; this.hooks.clear(w.s); }
  }
  private burst(k: string, x: number, y: number, n: number, sp: number, g = 500, up = 1) { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, o = this.add.image(x, y, k).setDepth(12); this.worldObjs.push(o); this.bits.push({ o, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.6 - sp * up, t: 0.55, g }); } }
  private onEvent(e: GameEvent) {
    const q = this.sound2;
    if (e.t === 'score') { const v = this.cameras.main.scrollX; this.hooks.popup(String(e.v), (e.x - v) / VIEW_W, (e.y - this.cameras.main.scrollY) / VIEW_H); return; }
    q.fx(e.t);
    if (e.t === 'postcard') this.hooks.card(this.world.s.postcards[this.world.s.postcards.length - 1]);
    if (e.t === 'break') { const c = this.cells.get(`${e.x / 16},${e.y / 16}`); c?.setVisible(false); this.halos.get(`${e.x / 16},${e.y / 16}`)?.setVisible(false); this.burst('shard', e.x + 8, e.y + 8, 5, 90, 800, 1.6); }
    if (e.t === 'coin') { const c = this.cells.get(`${Math.floor(e.x / 16)},${Math.floor(e.y / 16)}`); if (c?.texture.key.startsWith('coin')) c.setVisible(false); this.burst('white', e.x, e.y, 5, 50, 100, 0.2); }
    if (e.t === 'coinpop') { const o = this.add.image(e.x + 8, e.y - 6, 'coin-0').setDepth(12); this.worldObjs.push(o); this.bits.push({ o, vx: 0, vy: -200, t: 0.45, g: 800 }); }
    if (e.t === 'spring') { const m = Math.floor(e.x / 16); for (let i = -1; i < 2; i++) this.sprung.set(m + i, this.world.s.tick); }
    if (e.t === 'crumble') this.burst('shard', e.x, e.y, 3, 40, 700, 0.3);
    if (e.t === 'splash') this.burst('spray', e.x, e.y, 14, 110, 600, 1.5);
    if (e.t === 'land') this.burst('dust', e.x, e.y - 1, 4, 34, 60, 0.2);
    if (e.t === 'stomp' || e.t === 'kick' || e.t === 'puff') this.burst('white', e.x, e.y + 4, 6, 70, 200, 0.3);
    if (e.t === 'power' || e.t === 'postcard') this.burst('white', e.x + 8, e.y + 8, 10, 90, 0, 0);
    if (e.t === 'checkpoint') { this.lanterns.forEach((l, i) => i <= this.world.s.checkpoint && l.setTexture(this.skin('lantern1'))); this.hooks.popup('Checkpoint', (e.x - this.cameras.main.scrollX) / VIEW_W, 0.55); }
    if (e.t === 'arrive') this.snap = true;
    if (e.t === 'die' || e.t === 'flag') q.stop();
    if (e.t === 'break' && !this.calm) this.cameras.main.shake(70, 0.002);
  }

  private draw(al: number) {
    const s = this.world.s, p = s.p, c = this.city, L = (a: number, b: number) => a + (b - a) * al, cam = this.cameras.main;
    const x = L(p.px, p.x), y = L(p.py, p.y), now = this.attract ? performance.now() / 16.7 : s.tick;
    // Camera
    const bonus = p.x > c.mainCols * TS, bz = c.zones[c.zones.length - 1];
    const lo = bonus ? bz.x0 * TS - 16 : 0, hi = (bonus ? (bz.x1 + 1) * TS : c.mainCols * TS) - VIEW_W;
    const tx = this.attract ? 60 + (this.calm ? 0 : (Math.sin(now / 900 - 1.57) + 1) * 260) : Phaser.Math.Clamp(x + 5 - VIEW_W * 0.42, lo, hi);
    // Keep the ground under the player on screen, so every jump down can be judged; rise only when headroom runs out.
    const under = this.floors[Math.floor((p.x + 5) / TS)] ?? -1; if (under >= 0) this.floor = under;
    let ty = ROWS * TS - VIEW_H;
    if (s.mode === 'dying') ty = this.camY; else if (bonus) ty = Math.max(-8, Math.min(ty, y - (p.grounded ? 70 : 42))); else ty = Math.max(-64, Math.min(ty, this.floor + 32 - VIEW_H, y - (p.grounded ? 34 : 6)));
    // Look up when an uncollected postcard is close above, so it shows (clear of the score line) before you jump.
    if (s.mode === 'play' && !this.attract) for (const i of s.items) if (i.kind === 'postcard' && Math.abs(i.x - p.x) < 120 && i.y < p.y && p.y + p.h - i.y < 130) ty = Math.min(ty, Math.max(bonus ? -40 : -64, i.y - 38));
    this.camX = tx; if (this.snap) { this.camY = ty; this.snap = false; } else this.camY += (ty - this.camY) * 0.12;
    cam.setScroll(Math.round(this.camX * SCALE) / SCALE, Math.round(this.camY * SCALE) / SCALE);
    const vx = cam.scrollX, col = (vx + VIEW_W / 2) / TS, climb = ROWS * TS - VIEW_H - cam.scrollY;
    // Backdrops fade into each other around district borders
    for (const { zone, parts } of this.bgs.values()) {
      const under = zone.x0 > c.mainCols; let a = under ? (bonus ? 1 : 0) : bonus ? 0 : Phaser.Math.Clamp((col - zone.x0) / 14 + 0.5, 0, 1); if (zone.x0 === 0 && !bonus) a = 1;
      for (const q of parts) { q.o.setVisible(a > 0).setAlpha(a); if (a > 0) { q.o.tilePositionX = vx * q.speed + now * q.drift / 60; q.o.y = under ? q.y : q.y + climb * q.speed * 0.8; } }
    }
    const pc = (p.x + 5) / TS, z = c.zones.find(q => pc >= q.x0 && pc < q.x1 + 1) ?? c.zones[0];
    if (z !== this.zone) { this.zone = z; if (!this.attract) { this.hooks.zone(z); if (s.mode === 'play') this.sound2.play(z.theme); } }
    // Tiles that animate
    const cf = Math.floor(now / 8) % 4, pk = Math.floor(now / 22) % 3 === 0 ? this.skin('packet2') : this.skin('packet');
    for (const [k, o] of this.cells) {
      if (!o.visible || o.x < vx - 20 || o.x > vx + VIEW_W + 20) continue;
      const i = k.indexOf(','), cx = +k.slice(0, i), cy = +k.slice(i + 1), t = s.grid[cy * c.cols + cx];
      if (t === T.COIN) o.setTexture(`coin-${cf}`); else if (t === T.BELT_R || t === T.BELT_L) o.setTexture(`belt-${Math.floor(now / 5) % 4}`); else if (t === T.BOUNCE) o.setScale(1, s.tick - (this.sprung.get(cx) ?? -99) < 8 ? 0.7 : 1).setOrigin(0.5, 1).setY(cy * 16 + 16); else { if (t === T.USED) o.setTexture('used'); else if (t === T.PACKET) o.setTexture(pk); const h = s.hits[k], d = h === undefined ? 99 : s.tick - h; o.y = cy * 16 + 8 - (d < 12 ? Math.sin(d / 12 * Math.PI) * 6 : 0); }
    }
    for (const [k, o] of this.stones) { const i = k.indexOf(','), cx = +k.slice(0, i), cy = +k.slice(i + 1), n = s.crumbs[k]; o.setVisible(s.grid[cy * c.cols + cx] === T.CRUMBLE).setX(cx * 16 + (n !== undefined && n < 40 && !this.calm ? Math.round(Math.sin(n * 1.9 + cx)) : 0)); }
    for (const { t, o } of this.glows) { const n = glow(t, s.tick); o.setTexture(`glow-${t === T.GLOW_B ? 1 : 0}-${n ? 1 : 0}`).setAlpha(n && n < 45 ? this.calm ? 0.65 : Math.floor(n / 6) % 2 ? 1 : 0.55 : 1); }
    const wf = Math.floor(now / 24) % 2; for (const q of this.water) if (q.x * 16 > vx - 16 && q.x * 16 < vx + VIEW_W + 16) { const t = this.map.getTileAt(q.x, q.y); if (t) t.index = S.TILE.water0 + (q.x + wf) % 2; }
    // Entities
    const live = new Set<number>();
    const put = (id: number, key: string, ex: number, ey: number, ox: number, oy: number, depth: number, flip = false, fy = false) => { live.add(id); let o = this.ents.get(id); if (!o) { o = this.add.image(0, 0, key); this.ents.set(id, o); this.worldObjs.push(o); } o.setTexture(key).setOrigin(ox, oy).setPosition(ex, ey).setDepth(depth).setFlipX(flip).setFlipY(fy); return o; };
    for (const f of s.platforms) { const k = `ve-${f.kind}-${f.w}`; if (!this.textures.exists(k)) { const v = S.vehicle(f.kind, f.w); this.textures.addCanvas(k, v.c); this.registry.set(k, v.oy); } put(f.id, k, L(f.px, f.x), L(f.py, f.y) - this.registry.get(k), 0, 0, f.kind === 'peaktram' ? 3 : ['tram', 'minibus', 'bus', 'taxi', 'train', 'metro', 'cab', 'citybus', 'tourbus', 'nytrain', 'ddbus', 'blackcab', 'tubetrain', 'bjtrain', 'metro12', 'dragon', 'dragonhead', 'dragontail'].includes(f.kind) ? 1 : -2); }
    if (!this.attract) for (const e of s.enemies) {
      const fr = e.state === 'squashed' ? 2 : e.kind === 'basket' && e.state !== 'walk' && e.state !== 'idle' ? (e.state === 'roll' ? 2 + Math.floor(now / 4) % 2 : 2) : Math.floor(now / (e.kind === 'trolley' ? 5 : 9)) % 2;
      const wob = e.state === 'closed' && e.t > 4.5 ? Math.sin(now) : 0;
      put(e.id, `${this.skin(e.kind)}-${fr}`, L(e.px, e.x) + e.w / 2 + wob, L(e.py, e.y) + e.h + (e.kind === 'kite' ? 4 : 1), 0.5, 1, 5, e.dir > 0, e.state === 'flipped');
    }
    for (const i of s.items) put(i.id, this.skin(i.kind), L(i.px, i.x) + 7, L(i.py, i.y) + 15 + (i.kind === 'postcard' ? Math.sin(now / 18) * 2 : 0), 0.5, 1, i.rise > 0 ? 1 : 6);
    for (const b of s.balls) put(b.id, this.skin('ball'), L(b.px, b.x) + 3, L(b.py, b.y) + 3, 0.5, 0.5, 9);
    if (!this.attract) c.vents.forEach((v, i) => {
      if (v.x < vx - 60 || v.x > vx + VIEW_W + 60) return;
      const n = 11, rise = v.y - v.top + 14;
      for (let j = 0; j < n; j++) { const k = (now / 45 + j / n) % 1; put(-1000 - i * 10 - j, 'puff', v.x + v.w / 2 + Math.sin(j * 2.4 + now / 20) * v.w * 0.28, v.y - k * rise, 0.5, 0.5, 4).setAlpha(0.9 * (1 - k * 0.7)).setScale(0.6 + k * 0.7); }
    });
    for (const [id, o] of this.ents) if (!live.has(id)) { o.destroy(); this.ents.delete(id); }
    // Hero
    const run = Math.abs(p.vx) > 8, fr = Math.floor(p.anim / 9) % 4;
    const pose = s.mode === 'dying' ? 'dead' : p.throwT > 0 ? 'throw' : !p.grounded && s.mode === 'play' ? 'jump' : p.skid ? 'skid' : run ? (['run0', 'run1', 'run2', 'run1'] as const)[fr] : 'idle';
    this.hero.setTexture(`hero-${p.big ? 1 : 0}-${pose}`).setPosition(x + 5, y + p.h + 1).setFlipX(p.face < 0).setDepth(s.mode === 'dying' ? 20 : 10)
      .setVisible(!(p.inv > 0 && s.mode === 'play' && Math.floor(s.tick / 4) % 2)).setAlpha(s.mode === 'warp' ? Math.max(0, 1 - s.modeT * 2) : s.mode === 'walkoff' && p.x >= c.goal.door ? 0 : 1);
    if (p.tea > 0 && (p.tea > 2.5 || Math.floor(s.tick / 6) % 2)) this.hero.setTint(Math.floor(s.tick / 5) % 2 ? 0xffd9a0 : 0xffffff); else if (p.balls) this.hero.setTint(0xffe6c4); else this.hero.clearTint();
    const drop = s.mode === 'flag' ? Math.min(1, s.modeT) : s.mode === 'walkoff' || s.mode === 'clear' ? 1 : 0; this.flagImg.y = c.goal.top + 4 + drop * (c.goal.base - c.goal.top - 26);
    this.sound2.hurry = s.time < 40 && s.mode === 'play';
    if (!this.attract) this.hooks.hud(s, this.lives, this.zone!);
  }
}
