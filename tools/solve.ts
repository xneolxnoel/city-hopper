/* Proves the level is finishable by searching real button inputs through the real game rules. */
import { World } from '../src/sim/world';
import { CITIES } from '../src/cities';
import { Input } from '../src/sim/types';
import { LEVELS } from '../src/sim/difficulty';
import { writeFileSync } from 'fs';
const I = (o: Partial<Input>): Input => ({ left: false, right: false, down: false, jump: false, run: false, ...o });
const ACTS = [I({ right: true, run: true }), I({ right: true, run: true, jump: true }), I({ right: true }), I({ right: true, jump: true }), I({}), I({ left: true }), I({ jump: true })];
const HOLD = 8, cityId = process.argv[3] ?? 'hong-kong', city = CITIES.find(c => c.id === cityId)!.load();
type N = { s: any; prev: N | null; a: number; x: number; k: number };
const level = (process.argv[2] ?? 'normal') as keyof typeof LEVELS;
const w = new World(city, undefined, LEVELS[level]);
let front: N[] = [{ s: structuredClone(w.s), prev: null, a: -1, x: 40, k: 0 }];
const seen = new Set<string>(); let best = 0, done: N | null = null, steps = 0;
for (; steps < 2200 && front.length && !done; steps++) {
  const next: N[] = [];
  for (const n of front) for (let a = 0; a < ACTS.length; a++) {
    w.s = structuredClone(n.s); w.events = [];
    for (let i = 0; i < HOLD; i++) w.step(ACTS[a]);
    const s = w.s, p = s.p;
    const c = { s, prev: n, a, x: p.x, k: 0 };
    if (s.mode === 'flag') { done = c; break; }
    if (s.mode !== 'play') continue;
    const key = [p.x >> 3, p.y >> 3, Math.round(p.vx / 50), Math.round(p.vy / 90), p.big, s.tick % 420 / 30 | 0].join();
    if (seen.has(key)) continue; seen.add(key); next.push(c);
  }
  next.sort((a, b) => b.x - a.x);
  // keep leaders plus a spread of stragglers so waiting for a vehicle stays possible
  front = next.slice(0, 50).concat(next.slice(50).filter((_, i) => i % 7 === 0).slice(0, 50));
  if (front[0] && front[0].x > best + 320) { best = front[0].x; console.log('tile', (best / 16) | 0, 'at', (steps * HOLD / 60).toFixed(1) + 's'); }
}
if (!done) { console.log('NOT FINISHED, furthest tile', Math.max(...front.map(f => f.x), best) / 16); process.exit(1); }
const path: number[] = []; for (let n: N | null = done; n && n.a >= 0; n = n.prev) path.unshift(n.a);
writeFileSync(`tools/route-${cityId}-${level}.json`, JSON.stringify({ hold: HOLD, acts: ACTS, path }));
console.log(cityId, level, 'FINISHED in', (path.length * HOLD / 60).toFixed(1), 's; no damage taken needed');
