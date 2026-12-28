/* Proves a level (or its underground) is finishable by searching real button inputs through the real game rules.
   Usage: solve.ts <easy|normal|hard> <city> [bonus|nosteam] [climb]   (climb: head for the top instead of the right, for stations you go up through) */
import { World } from '../src/sim/world';
import { CITIES } from '../src/cities';
import { Input } from '../src/sim/types';
import { LEVELS } from '../src/sim/difficulty';
import { writeFileSync } from 'fs';
const I = (o: Partial<Input>): Input => ({ left: false, right: false, down: false, jump: false, run: false, ...o });
const ACTS = [I({ right: true, run: true }), I({ right: true, run: true, jump: true }), I({ right: true }), I({ right: true, jump: true }), I({}), I({ left: true }), I({ jump: true }), I({ left: true, jump: true })];
const HOLD = 8, cityId = process.argv[3] ?? 'hong-kong', city = CITIES.find(c => c.id === cityId)!.load(), bonus = process.argv[4] === 'bonus';
if (process.argv[4] === 'nosteam') city.vents = [];
type N = { s: any; prev: N | null; a: number; x: number; key?: string };
const level = (process.argv[2] ?? 'normal') as keyof typeof LEVELS;
const w = new World(city, undefined, LEVELS[level]);
if (bonus) { const p = w.s.p, t = city.warps[0]; p.x = p.px = t.toX; p.y = p.py = t.toY - p.h; }
let front: N[] = [{ s: structuredClone(w.s), prev: null, a: -1, x: 40 }];
const seen = new Set<string>(); let best = 0, done: N | null = null, steps = 0, high = '';
for (; steps < 1500 && front.length && !done; steps++) {
  const next: N[] = [], fresh = new Set<string>();
  for (const n of front) for (let a = 0; a < ACTS.length; a++) {
    w.s = structuredClone(n.s); w.events = [];
    for (let i = 0; i < HOLD; i++) w.step(ACTS[a]);
    const s = w.s, p = s.p, c = { s, prev: n, a, x: p.x };
    if (bonus ? s.mode === 'warp' : s.mode === 'flag') { done = c; break; }
    if (s.mode !== 'play') continue;
    const key = [p.x >> 3, p.y >> 3, Math.round(p.vx / 50), Math.round(p.vy / 90), p.big, s.tick % 420 / 30 | 0].join();
    if (seen.has(key)) continue; if (!fresh.has(key)) { fresh.add(key); next.push({ ...c, key } as N); }
  }
  next.sort((a, b) => process.argv[5] === 'climb' ? a.s.p.y - b.s.p.y : b.x - a.x);
  // Keep the leaders, plus a few states from every patch of the map so climbs and waits stay possible.
  const patch: Record<string, number> = {}, lead = next.slice(0, bonus ? 10 : 40), rest = next.slice(lead.length).filter(c => { const k = `${c.x >> 5},${c.s.p.y >> 5}`; return (patch[k] = (patch[k] ?? 0) + 1) <= 2; });
  front = lead.concat(rest.slice(0, bonus ? 500 : 90)); for (const c of front) seen.add(c.key!);
  if (front[0] && front[0].x > best + 1) { best = front[0].x; high = `tile ${(best / 16).toFixed(1)}, height ${((384 - front[0].s.p.y - front[0].s.p.h) / 16).toFixed(1)}, at ${(steps * HOLD / 60).toFixed(0)}s`; }
}
if (!done) { console.log(cityId, level, bonus ? 'bonus' : '', 'NOT FINISHED, furthest', high); process.exit(1); }
const path: number[] = []; for (let n: N | null = done; n && n.a >= 0; n = n.prev) path.unshift(n.a);
if (process.argv[4] !== 'nosteam') writeFileSync(`tools/route-${cityId}-${bonus ? 'bonus' : level}.json`, JSON.stringify({ hold: HOLD, acts: ACTS, path }));
console.log(cityId, bonus ? 'bonus' : level, 'FINISHED in', (path.length * HOLD / 60).toFixed(1), 's, hearts left', done.s.hearts);
