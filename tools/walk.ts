/* Plays like a newcomer: hold right against each wall (with and without jumping) and report where that gets you. */
import { World } from '../src/sim/world';
import { CITIES } from '../src/cities';
const c = CITIES.find(q => q.id === process.argv[2])!.load(), from = +process.argv[3], h = +process.argv[4];
for (const run of [false, true]) for (const jump of [false, true]) {
  const w = new World(c), p = w.s.p; w.s.enemies = []; p.x = p.px = from * 16; p.y = p.py = (24 - h) * 16 - 14;
  for (let i = 0; i < 480; i++) w.step({ left: false, right: true, down: false, jump: jump && i % 45 < 25, run });
  console.log({ run, jump }, 'after 8s: tile', (p.x / 16).toFixed(1), 'height', ((384 - p.y - p.h) / 16).toFixed(1), w.s.mode);
}
