import { CityDef, EnemyKind, GameEvent, glow, Input, ItemKind, ROWS, T, TS, VIEW_W, VehicleKind } from './types';

import { Difficulty, LEVELS } from './difficulty';

/* Deterministic game rules, 60 steps a second. No rendering or browser APIs in this file. */
const DT = 1 / 60;
const WALK = 94, RUN = 154, TEA_RUN = 186;
const COYOTE = 7, BUFFER = 8;

export interface Body { x: number; y: number; px: number; py: number; w: number; h: number; vx: number; vy: number; grounded: boolean; }
export interface Player extends Body {
  big: boolean; balls: boolean; tea: number; inv: number; face: 1 | -1; coyote: number; buffer: number;
  jumpHeld: boolean; fast: boolean; boost: boolean; ride: number; anim: number; combo: number; throwT: number; skid: boolean;
}
export interface Enemy extends Body { id: number; kind: EnemyKind; dir: 1 | -1; state: 'idle' | 'walk' | 'closed' | 'roll' | 'squashed' | 'flipped'; t: number; baseY: number; }
export interface Item extends Body { id: number; kind: ItemKind; rise: number; dir: 1 | -1; dead: boolean; }
export interface Ball extends Body { id: number; dead: boolean; t: number; }
export interface Platform { id: number; kind: VehicleKind; x: number; y: number; px: number; py: number; w: number; t: number; sink: number; going: boolean; /** Ticks since a balloon last had a rider. */ idle?: number; }
export type Mode = 'play' | 'dying' | 'warp' | 'flag' | 'walkoff' | 'dead' | 'clear';

export interface WorldState {
  mode: Mode; modeT: number; tick: number; time: number; score: number; coins: number; hearts: number; postcards: number[]; extraLives: number;
  grid: Uint8Array; hits: Record<string, number>; /** Cracked stones, in steps since first stood on. */ crumbs: Record<string, number>; p: Player;
  enemies: Enemy[]; items: Item[]; balls: Ball[]; platforms: Platform[];
  checkpoint: number; warp: number; nextId: number; prevJump: boolean; prevRun: boolean; flagBonus: number;
}

const overlap = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const solid = (t: number) => t === T.GROUND || t === T.BRICK || t === T.PACKET || t === T.USED || t === T.CRATE || t === T.BELT_R || t === T.BELT_L;
const oneway = (t: number) => t === T.ONEWAY || t === T.BOUNCE || t === T.CRUMBLE;
/** Steps a cracked stone holds once stood on, and when it is back. */
const CRACK = 36, REGROW = 200;

/** Spends one heart; false when that was the last. */
const spendHeart = (s: WorldState) => --s.hearts > 0;

export class World {
  s: WorldState;
  events: GameEvent[] = [];
  /** Set once steam has carried the player, so the tip can stop. */
  lifted = false;
  constructor(public city: CityDef, carry?: { score: number; coins: number; checkpoint: number; postcards: number[] }, public diff: Difficulty = LEVELS.normal) {
    const cp = carry?.checkpoint ?? -1;
    const at = cp >= 0 ? city.checkpoints[cp] : city.start;
    let id = 1;
    const body = (x: number, y: number, w: number, h: number): Body => ({ x, y, px: x, py: y, w, h, vx: 0, vy: 0, grounded: false });
    const sizes: Record<EnemyKind, [number, number]> = { pigeon: [13, 13], kite: [16, 9], basket: [15, 14], trolley: [18, 15] };
    this.s = {
      mode: 'play', modeT: 0, tick: 0, time: diff.time, score: carry?.score ?? 0, coins: carry?.coins ?? 0, hearts: diff.hearts,
      postcards: [...(carry?.postcards ?? [])], extraLives: 0, grid: city.grid.slice(), hits: {}, crumbs: {},
      p: { ...body(at.x, at.y - 14, 10, 14), big: false, balls: false, tea: 0, inv: 0, face: 1, coyote: 0, buffer: 0, jumpHeld: false, fast: false, boost: false, ride: 0, anim: 0, combo: 0, throwT: 0, skid: false },
      enemies: city.enemies.map(e => {
        const [w, h] = sizes[e.kind];
        return { ...body(e.x, e.y - h, w, h), id: id++, kind: e.kind, dir: -1 as const, state: 'idle' as const, t: 0, baseY: e.y - h };
      }),
      items: city.items.map(i => ({ ...body(i.x, i.y - 14, 14, 14), id: id++, kind: i.kind, rise: 0, dir: 1 as const, dead: false }))
        .filter((_, i) => !(carry?.postcards ?? []).includes(i)),
      balls: [],
      platforms: city.platforms.map(p => ({ id: id++, kind: p.kind, x: p.x, y: p.y, px: p.x, py: p.y, w: p.w, t: p.phase * p.period, sink: 0, going: false })),
      checkpoint: cp, warp: -1, nextId: id, prevJump: false, prevRun: false, flagBonus: 0,
    };
  }

  usesCheckpoint(i: number) { return this.diff.allCheckpoints || this.city.checkpoints[i].border; }
  tile(cx: number, cy: number) {
    if (cx < 0 || cx >= this.city.cols) return T.GROUND;
    if (cy < 0 || cy >= ROWS) return T.EMPTY;
    const t = this.s.grid[cy * this.city.cols + cx];
    return t === T.GLOW_A || t === T.GLOW_B ? glow(t, this.s.tick) ? T.ONEWAY : T.EMPTY : t;
  }
  private setTile(cx: number, cy: number, t: number) { this.s.grid[cy * this.city.cols + cx] = t; }
  private emit(t: string, x: number, y: number, v?: number) { this.events.push({ t, x, y, v }); }
  private score(n: number, x: number, y: number) { this.s.score += n; this.emit('score', x, y, n); }
  private coin(x: number, y: number) {
    this.s.coins++; this.s.score += 100; this.emit('coin', x, y);
    if (this.s.coins % 100 === 0) { this.s.extraLives++; this.emit('life', x, y); }
  }

  /** Moves a body against tiles. Returns the horizontal hit direction, or 0. */
  private moveX(b: Body, dx: number): number {
    b.x += dx;
    if (!dx) return 0;
    const cx = Math.floor((dx > 0 ? b.x + b.w - 0.001 : b.x) / TS);
    const y0 = Math.floor(b.y / TS), y1 = Math.floor((b.y + b.h - 0.001) / TS);
    for (let cy = y0; cy <= y1; cy++) if (solid(this.tile(cx, cy))) {
      b.x = dx > 0 ? cx * TS - b.w : (cx + 1) * TS;
      return Math.sign(dx);
    }
    return 0;
  }
  private moveY(b: Body, dy: number, onHead?: (cx: number, cy: number) => void) {
    const oldBottom = b.y + b.h;
    b.y += dy; b.grounded = false;
    const x0 = Math.floor(b.x / TS), x1 = Math.floor((b.x + b.w - 0.001) / TS);
    if (dy >= 0) {
      const cy = Math.floor((b.y + b.h) / TS);
      for (let cx = x0; cx <= x1; cx++) {
        const t = this.tile(cx, cy);
        if (solid(t) || (oneway(t) && oldBottom <= cy * TS + 0.01)) { b.y = cy * TS - b.h; b.vy = 0; b.grounded = true; return; }
      }
    } else {
      const cy = Math.floor(b.y / TS);
      const hits: number[] = [];
      for (let cx = x0; cx <= x1; cx++) if (solid(this.tile(cx, cy))) hits.push(cx);
      if (!hits.length) return;
      // Forgive clipped corners: slide around a block when only a few pixels overlap.
      if (onHead && hits.length === 1) {
        const l = b.x + b.w - hits[0] * TS, r = (hits[0] + 1) * TS - b.x;
        if (l > 0 && l <= 4 && !solid(this.tile(hits[0] - 1, cy))) { b.x = hits[0] * TS - b.w; return; }
        if (r > 0 && r <= 4 && !solid(this.tile(hits[0] + 1, cy))) { b.x = (hits[0] + 1) * TS; return; }
      }
      b.y = (cy + 1) * TS; b.vy = 0;
      if (onHead) {
        const mid = b.x + b.w / 2;
        hits.sort((a, c) => Math.abs(a * TS + 8 - mid) - Math.abs(c * TS + 8 - mid));
        onHead(hits[0], cy);
      }
    }
  }

  private hitBlock(cx: number, cy: number) {
    const s = this.s, t = this.tile(cx, cy), x = cx * TS, y = cy * TS;
    if (t !== T.BRICK && t !== T.PACKET) { this.emit('bump', x, y); return; }
    const c = this.city.contents[`${cx},${cy}`];
    for (const e of s.enemies) if (e.state !== 'squashed' && e.state !== 'flipped' && overlap(e, { x, y: y - 4, w: TS, h: 5 })) this.flip(e, 100);
    if (t === T.PACKET || c) {
      this.setTile(cx, cy, T.USED); s.hits[`${cx},${cy}`] = s.tick; this.emit('blockhit', x, y);
      if (!c || c === 'coin') { this.coin(x + 8, y - 8); this.emit('coinpop', x, y); }
      else {
        const it: Item = { x: x + 1, y: y + 1, px: x + 1, py: y + 1, w: 14, h: 14, vx: 0, vy: 0, grounded: false, id: s.nextId++, kind: c, rise: 16, dir: 1, dead: false };
        s.items.push(it); this.emit('sprout', x, y);
      }
    } else if (s.p.big) { this.setTile(cx, cy, T.EMPTY); s.score += 50; this.emit('break', x, y); }
    else { s.hits[`${cx},${cy}`] = s.tick; this.emit('blockhit', x, y); this.emit('bump', x, y); }
  }
  private flip(e: Enemy, pts: number) { e.state = 'flipped'; e.t = 0; e.vy = -170; this.score(pts, e.x, e.y); this.emit('kick', e.x + e.w / 2, e.y + e.h / 2); }
  private grow() { const p = this.s.p; if (!p.big) { p.big = true; p.h = 26; p.y -= 12; p.py -= 12; } }
  private hurt() {
    const p = this.s.p;
    if (p.inv > 0 || this.s.mode !== 'play') return;
    if (p.big) { p.big = false; p.balls = false; p.h = 14; p.y += 12; p.py += 12; p.inv = 1.8; this.emit('hurt', p.x, p.y); }
    else if (spendHeart(this.s)) { p.inv = 2; this.emit('hurt', p.x, p.y); }
    else this.die();
  }
  private die() {
    const s = this.s; if (s.mode !== 'play') return;
    s.mode = 'dying'; s.modeT = 0; s.p.vy = -260; s.p.vx = 0; this.emit('die', s.p.x, s.p.y);
  }

  step(inp: Input) {
    const s = this.s, p = s.p;
    s.tick++; s.modeT += DT;
    p.px = p.x; p.py = p.y;
    const jumpEdge = inp.jump && !s.prevJump, runEdge = inp.run && !s.prevRun;
    s.prevJump = inp.jump; s.prevRun = inp.run;

    if (s.mode === 'dying') {
      if (s.modeT > 0.35) { p.vy = Math.min(p.vy + 700 * DT, 300); p.y += p.vy * DT; } else p.vy = -240;
      if (s.modeT > 2) s.mode = 'dead';
      return;
    }
    if (s.mode === 'warp') {
      const w = this.city.warps[s.warp];
      if (s.modeT < 0.5) p.y += w.auto ? 0 : 26 * DT;
      if (s.modeT >= 0.55) { p.x = p.px = w.toX; p.y = p.py = w.toY - p.h; p.vx = p.vy = 0; s.mode = 'play'; this.emit('arrive', p.x, p.y); }
      return;
    }
    if (s.mode === 'flag') {
      const g = this.city.goal;
      p.y = Math.min(p.y + 110 * DT, g.base - p.h);
      if (p.y >= g.base - p.h && s.modeT > 1) { s.mode = 'walkoff'; s.modeT = 0; p.x += 6; }
      return;
    }
    if (s.mode === 'walkoff') {
      p.face = 1; p.vx = 70; p.grounded = true; p.x += 70 * DT; p.anim += 70 * DT;
      if (s.time > 0) { const d = Math.min(s.time, 3); s.time -= d; s.score += Math.round(d * 20); if (s.tick % 4 === 0) this.emit('tally', p.x, p.y); }
      if (p.x >= this.city.goal.door) p.x = this.city.goal.door;
      if (p.x >= this.city.goal.door && s.time <= 0 && s.modeT > 1.5) { s.time = 0; s.mode = 'clear'; this.emit('clear', p.x, p.y); }
      return;
    }
    if (s.mode !== 'play') return;

    s.time -= DT;
    if (s.time <= 0) { s.time = 0; this.die(); return; }

    this.stepPlatforms(); this.stepStones();
    this.stepPlayer(inp, jumpEdge, runEdge);
    if ((s.mode as Mode) !== 'play') return;
    this.stepEnemies(); this.stepBalls(); this.stepItems();
  }

  private stepStones() {
    const s = this.s, p = s.p;
    for (const k of Object.keys(s.crumbs)) {
      const [cx, cy] = k.split(',').map(Number), n = ++s.crumbs[k];
      if (n === CRACK) { this.setTile(cx, cy, T.EMPTY); this.emit('crumble', cx * TS + 8, cy * TS + 6); }
      if (n >= REGROW && !overlap(p, { x: cx * TS, y: cy * TS, w: TS, h: TS })) { this.setTile(cx, cy, T.CRUMBLE); delete s.crumbs[k]; }
    }
  }

  private stepPlatforms() {
    const s = this.s, p = s.p;
    s.platforms.forEach((f, i) => {
      const d = this.city.platforms[i];
      f.px = f.x; f.py = f.y;
      const on = p.ride === f.id;
      if (d.mode === 'loop') {
        f.t += DT; const k = (1 - Math.cos((f.t / d.period) * Math.PI * 2)) / 2;
        f.x = d.x + d.dx * k; f.y = d.y + d.dy * k;
      } else if (d.mode === 'wheel') {
        f.t += DT; const a = (f.t / d.period) * Math.PI * 2; f.x = d.x + d.dx * Math.sin(a); f.y = d.y - d.dx * Math.cos(a);
      } else if (d.mode === 'float') {
        f.idle = on ? 0 : (f.idle ?? 99) + 1; // waits through a hop before drifting down
        f.sink = Math.max(0, Math.min(-d.dy, f.sink + (on ? 44 : f.idle > 50 ? -40 : 0) * DT)); f.y = d.y - f.sink;
      } else if (d.mode === 'sink') {
        f.t += DT; f.sink = Math.max(0, Math.min(40, f.sink + (on ? 22 : -26) * DT)); f.y = d.y + f.sink;
      } else {
        if (on && !f.going) { f.going = true; this.emit('bell', f.x, f.y); }
        // Return to the lower stop when the rider falls behind, so the tram can be retried.
        if (f.going && !on && p.x < f.x - 260) f.going = false;
        f.t = Math.max(0, Math.min(1, f.t + (f.going ? 1 : -2) * DT / d.period));
        f.x = d.x + d.dx * f.t; f.y = d.y + d.dy * f.t;
      }
      if (on) { this.moveX(p, f.x - f.px); p.y = f.y - p.h; }
    });
  }

  private stepPlayer(inp: Input, jumpEdge: boolean, runEdge: boolean) {
    const s = this.s, p = s.p, city = this.city;
    p.inv = Math.max(0, p.inv - DT); p.tea = Math.max(0, p.tea - DT); p.throwT = Math.max(0, p.throwT - DT);
    const dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    const max = inp.run ? (p.tea > 0 ? TEA_RUN : RUN) : p.tea > 0 ? 116 : WALK;
    p.skid = p.grounded && dir !== 0 && dir * p.vx < -20;
    if (dir) {
      const acc = p.skid ? 620 : inp.run ? 300 : 250;
      if (dir * p.vx < max) p.vx = dir > 0 ? Math.min(max, p.vx + acc * DT) : Math.max(-max, p.vx - acc * DT);
      else if (p.grounded) p.vx -= Math.sign(p.vx) * 200 * DT;
      if (p.grounded || dir * p.vx >= 0) p.face = dir as 1 | -1;
    } else if (p.grounded) { const f = 330 * DT; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }

    if (p.grounded) { p.coyote = COYOTE; p.combo = 0; } else p.coyote--;
    p.buffer = jumpEdge ? BUFFER : p.buffer - 1;
    if (p.buffer > 0 && p.coyote > 0) {
      p.fast = Math.abs(p.vx) > 120; p.vy = p.fast ? -296 : -250; p.jumpHeld = true; p.grounded = false; p.coyote = 0; p.buffer = 0; p.ride = 0; p.boost = false;
      this.emit(p.big ? 'jumpbig' : 'jump', p.x + 5, p.y + p.h);
    }
    if (!inp.jump || p.vy >= 0) p.jumpHeld = false;
    if (p.vy >= 0) p.boost = false;
    const vent = city.vents.find(v => p.x + 5 > v.x && p.x + 5 < v.x + v.w && p.y + p.h <= v.y + 1 && p.y + p.h > v.top - 24);
    if (vent) { this.lifted = true; p.vy += (-215 * Math.max(-0.4, Math.min(1, (p.y + p.h - vent.top) / 20)) - p.vy) * 0.16; p.jumpHeld = false; p.boost = false; }
    else p.vy = Math.min(275, p.vy + (p.boost ? 540 : p.jumpHeld ? (p.fast ? 540 : 450) : 1560) * DT);

    if (this.moveX(p, p.vx * DT)) p.vx = 0;
    if (p.x < 0) { p.x = 0; p.vx = 0; }
    const wasAir = !p.grounded && !p.ride, fall = p.vy, oldBottom = p.y + p.h;
    this.moveY(p, p.vy * DT, (cx, cy) => this.hitBlock(cx, cy));
    p.ride = 0;
    if (p.vy >= 0 && !p.grounded) for (const f of s.platforms) {
      if (p.x + p.w > f.x + 1 && p.x < f.x + f.w - 1 && oldBottom <= Math.max(f.py, f.y) + 3 && p.y + p.h >= f.y) {
        p.y = f.y - p.h; p.vy = 0; p.grounded = true; p.ride = f.id; break;
      }
    }
    if (p.grounded && !p.ride) {
      const cy = Math.floor((p.y + p.h) / TS), under = [p.x, p.x + p.w - 0.001].map(x => this.tile(Math.floor(x / TS), cy)), t = this.tile(Math.floor((p.x + p.w / 2) / TS), cy);
      for (const x of [p.x, p.x + p.w - 0.001]) { const cx = Math.floor(x / TS), k = `${cx},${cy}`; if (this.tile(cx, cy) === T.CRUMBLE && s.crumbs[k] === undefined) { s.crumbs[k] = 0; this.emit('crack', x, p.y + p.h); } }
      if (under.includes(T.BOUNCE)) { p.vy = -370; p.boost = true; p.grounded = false; p.coyote = 0; this.emit('spring', p.x + 5, p.y + p.h); }
      else if (t === T.BELT_R || t === T.BELT_L) this.moveX(p, (t === T.BELT_R ? 52 : -52) * DT);
    }
    if (p.grounded && wasAir && fall > 200) this.emit('land', p.x + 5, p.y + p.h);
    p.anim = p.grounded ? p.anim + Math.abs(p.vx) * DT : p.anim;

    // Coins and hazards
    for (let cy = Math.floor(p.y / TS); cy <= Math.floor((p.y + p.h - 0.01) / TS); cy++)
      for (let cx = Math.floor(p.x / TS); cx <= Math.floor((p.x + p.w - 0.01) / TS); cx++) {
        const t = this.tile(cx, cy);
        if (t === T.COIN) { this.setTile(cx, cy, T.EMPTY); this.coin(cx * TS + 8, cy * TS + 8); }
        if ((t === T.WATER || t === T.ROAD) && p.y + p.h > cy * TS + 12 && !p.ride) { this.emit(t === T.WATER ? 'splash' : 'bump', p.x + 5, cy * TS + 8); this.die(); return; }
      }
    if (p.y > ROWS * TS + 8) { this.die(); return; }

    if (runEdge && p.balls && s.balls.length < 2) {
      const x = p.face > 0 ? p.x + p.w : p.x - 7;
      s.balls.push({ x, y: p.y + 7, px: x, py: p.y + 7, w: 7, h: 7, vx: p.face * 230, vy: 40, grounded: false, id: s.nextId++, dead: false, t: 0 });
      p.throwT = 0.18; this.emit('throw', x, p.y);
    }
    city.checkpoints.forEach((c, i) => {
      if (i > s.checkpoint && this.usesCheckpoint(i) && p.x > c.x - 10 && p.x < city.mainCols * TS) { s.checkpoint = i; this.emit('checkpoint', c.x, c.y); }
    });
    city.warps.forEach((w, i) => {
      if (p.x + p.w / 2 > w.x && p.x + p.w / 2 < w.x + w.w && Math.abs(p.y + p.h - w.y) < 2 && p.grounded && (w.auto || inp.down)) {
        s.mode = 'warp'; s.modeT = 0; s.warp = i; this.emit('warp', p.x, p.y);
      }
    });
    const g = city.goal;
    if (p.x + p.w >= g.x && p.x < g.x + 40 && p.x < city.mainCols * TS) {
      s.mode = 'flag'; s.modeT = 0; p.x = g.x - p.w + 3; p.vx = p.vy = 0; p.face = 1;
      const k = Math.max(0, Math.min(1, (g.base - (p.y + p.h)) / (g.base - g.top - 14)));
      s.flagBonus = k > 0.92 ? 5000 : k > 0.6 ? 2000 : k > 0.3 ? 800 : 200;
      this.score(s.flagBonus, p.x + 14, p.y); this.emit('flag', p.x, p.y);
    }
  }

  private stepEnemies() {
    const s = this.s, p = s.p;
    for (const e of s.enemies) {
      e.px = e.x; e.py = e.y;
      if (e.state === 'idle') { if (Math.abs(e.x - p.x) < VIEW_W * 0.75) e.state = 'walk'; else continue; }
      e.t += DT;
      if (e.state === 'squashed') continue;
      if (e.state === 'flipped') { e.vy += 700 * DT; e.y += e.vy * DT; e.x += 40 * DT; continue; }
      if (Math.abs(e.x - p.x) > VIEW_W * 1.6) continue;
      if (e.kind === 'kite') { e.x -= 48 * this.diff.speed * DT; e.y = e.baseY + Math.sin(e.t * 2.6) * 20; }
      else {
        const sp = e.state === 'closed' ? 0 : e.state === 'roll' ? 200 : e.kind === 'trolley' ? 78 : e.kind === 'basket' ? 30 : 34;
        if (this.moveX(e, e.dir * sp * (e.state === 'walk' ? this.diff.speed : 1) * DT)) { e.dir = -e.dir as 1 | -1; if (e.state === 'roll') this.emit('bump', e.x, e.y); }
        e.vy = Math.min(270, e.vy + 900 * DT); this.moveY(e, e.vy * DT);
        if (e.grounded && e.state === 'walk' && e.kind !== 'trolley') {
          const ax = Math.floor((e.dir > 0 ? e.x + e.w : e.x) / TS), t = this.tile(ax, Math.floor((e.y + e.h + 2) / TS));
          if (!solid(t) && !oneway(t)) e.dir = -e.dir as 1 | -1;
        }
        if (e.state === 'closed' && e.t > 6) { e.state = 'walk'; e.t = 0; }
        if (e.state === 'roll') for (const o of s.enemies) if (o !== e && o.state !== 'squashed' && o.state !== 'flipped' && o.state !== 'idle' && overlap(e, o)) this.flip(o, 200);
      }
      if (!overlap(p, e)) continue;
      const stomp = p.vy > 0 && p.py + p.h <= e.py + 7;
      if (e.state === 'closed') { e.state = 'roll'; e.t = 0; e.dir = p.x + p.w / 2 < e.x + e.w / 2 ? 1 : -1; this.score(100, e.x, e.y); this.emit('kick', e.x, e.y); if (stomp) p.vy = -190; }
      else if (stomp) {
        p.combo++; this.score([100, 200, 400, 800, 1000][Math.min(p.combo - 1, 4)], e.x, e.y); this.emit('stomp', e.x + e.w / 2, e.y);
        p.vy = -225; p.y = e.y - p.h; p.jumpHeld = s.prevJump; p.fast = false;
        if (e.kind === 'basket') { e.state = 'closed'; e.t = 0; } else { e.state = 'squashed'; e.t = 0; }
      } else if (!(e.state === 'roll' && e.t < 0.25)) this.hurt();
    }
    s.enemies = s.enemies.filter(e => !(e.state === 'squashed' && e.t > 0.4) && e.y < ROWS * TS + 40);
  }

  private stepBalls() {
    const s = this.s;
    for (const b of s.balls) {
      b.px = b.x; b.py = b.y; b.t += DT; b.vy += 700 * DT;
      if (this.moveX(b, b.vx * DT) || b.t > 2.2 || Math.abs(b.x - s.p.x) > VIEW_W * 0.7) { b.dead = true; this.emit('puff', b.x, b.y); }
      this.moveY(b, b.vy * DT); if (b.grounded) b.vy = -155;
      for (const e of s.enemies) if (!b.dead && e.state !== 'squashed' && e.state !== 'flipped' && overlap(b, e)) { b.dead = true; this.flip(e, 200); }
    }
    s.balls = s.balls.filter(b => !b.dead && b.y < ROWS * TS);
  }

  private stepItems() {
    const s = this.s, p = s.p;
    for (const it of s.items) {
      it.px = it.x; it.py = it.y;
      if (it.rise > 0) { const d = Math.min(it.rise, 30 * DT); it.rise -= d; it.y -= d; continue; }
      if (it.kind === 'tart' || it.kind === 'tea') {
        if (Math.abs(it.x - p.x) < VIEW_W) {
          if (this.moveX(it, it.dir * 44 * DT)) it.dir = -it.dir as 1 | -1;
          it.vy = Math.min(270, it.vy + 800 * DT); this.moveY(it, it.vy * DT);
          if (it.kind === 'tea' && it.grounded) it.vy = -170;
        }
      }
      if (!overlap(p, it)) continue;
      it.dead = true;
      if (it.kind === 'postcard') { s.postcards.push(this.city.items.findIndex(d => d.kind === 'postcard' && Math.abs(d.x - it.x) < 1)); this.score(2000, it.x, it.y); this.emit('postcard', it.x, it.y); continue; }
      this.score(1000, it.x, it.y); this.emit('power', it.x, it.y);
      if (it.kind === 'tea') p.tea = 12; else { this.grow(); s.hearts = Math.min(this.diff.hearts, s.hearts + 1); if (it.kind === 'fishball') p.balls = true; }
    }
    s.items = s.items.filter(i => !i.dead && i.y < ROWS * TS + 20);
  }
}
