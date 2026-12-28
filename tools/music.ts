/* Checks bar lengths, then flags long melody notes that rub against the chord (a semitone away from a chord tone without being one). */
import { parse, TUNES } from '../src/music';
for (const [k, t] of Object.entries(TUNES)) {
  const p = parse(t), bad = p.bars.map((b, i) => [i + 1, b]).filter(b => b[1] !== t.bar), rub: string[] = [];
  for (const s of [t.kick, t.snare, t.hat, t.bass, t.comp]) if (t.bar % s.length) bad.push([-1, s.length]);
  for (const n of p.notes) if (n.len >= 4) { const c = p.chords[Math.floor(n.at / p.span)], pc = c.tones.map(x => x % 12); if (!pc.includes(n.midi % 12) && pc.includes((n.midi + 11) % 12)) rub.push(`bar ${Math.floor(n.at / t.bar) + 1} step ${n.at % t.bar}`); }
  console.log(k, t.title, (p.total * 15 / t.bpm).toFixed(0) + 's', Math.min(...p.notes.map(n => n.midi)), Math.max(...p.notes.map(n => n.midi)), bad.length ? 'BAD ' + JSON.stringify(bad) : 'ok', rub.join('; '), '\n   ', p.chords.map(c => 'C.D.EF.G.A.B'[(c.root - t.key) % 12] + (c.tones.some(n => (n - c.root + 48) % 12 === 3) ? 'm' : '')).join(' '));
}
