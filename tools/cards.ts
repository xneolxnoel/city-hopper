/* Proves each postcard can be reached: searches real inputs from a nearby start. Usage: cards.ts <city> <start tile> <start height> <card index> [walk]   (walk: never runs, the way a newcomer plays) */
import { World } from '../src/sim/world';
import { CITIES } from '../src/cities';
const [, , id, sx, sh, ci, slow] = process.argv, c = CITIES.find(q => q.id === id)!.load(), w = new World(c), n = +ci; w.s.enemies = []; const p = w.s.p; p.x = p.px = +sx * 16; p.y = p.py = (24 - +sh) * 16 - 14;
const card = c.items[n], A = [[1, 0, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 0, 1], [-1, 0, 0], [-1, 0, 1]].filter(a => !slow || !a[1]); let front = [structuredClone(w.s)]; const seen = new Set<string>();
for (let d = 0; d < 260 && front.length; d++) {
  const next: any[] = [];
  for (const f of front) for (const [x, run, jump] of A) { w.s = structuredClone(f); w.events = []; for (let i = 0; i < 8; i++) w.step({ left: x < 0, right: x > 0, down: false, run: !!run, jump: !!jump }); const s = w.s; if (s.postcards.includes(n)) { console.log(id, 'card', n, 'reached in', ((d + 1) * 8 / 60).toFixed(1), 's'); process.exit(0); } if (s.mode !== 'play') continue; const k = [s.p.x >> 3, s.p.y >> 3, Math.round(s.p.vx / 60), Math.round(s.p.vy / 90), d % 40 >> 2].join(); if (seen.has(k)) continue; seen.add(k); next.push(s); }
  next.sort((a, b) => Math.hypot(a.p.x - card.x, a.p.y - card.y) - Math.hypot(b.p.x - card.x, b.p.y - card.y)); const patch: Record<string, number> = {}; front = next.filter((s, i) => i < 30 || (patch[`${s.p.x >> 5},${s.p.y >> 5}`] = (patch[`${s.p.x >> 5},${s.p.y >> 5}`] ?? 0) + 1) <= 2).slice(0, 150);
}
console.log(id, 'card', n, 'NOT REACHED'); process.exit(1);
