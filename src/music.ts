/* Original songs written for this game in current pop and dance styles; nothing here is taken from a released record.
   Melody: digit = scale degree of C major, ' or , = octave up or down, # = sharp, *n = length in sixteenths (default 4), 0 = rest.
   Each part is three shared bars plus two endings, played a-a'-b-b', then four bars of breakdown. `key` transposes the lot (60 = C). */
export type Lead = 'pluck' | 'saw' | 'chip' | 'keys' | 'bell' | 'brass';
export interface Part { chords: string; tune: [string, string, string, string, string] }
export interface Tune { title: string; style: string; bpm: number; key: number; lead: Lead; swing?: number; kick: string; snare: string; hat: string; bass: string; bassTone: 'round' | 'saw' | 'sub'; comp: string; compTone: 'pad' | 'stab' | 'keys'; arp?: string; a: Part; b: Part }
export const TUNES: Record<string, Tune> = {
  // ---------- Hong Kong ----------
  street: { title: 'Neon Market', style: 'Canto synth-pop', bpm: 118, key: 57, lead: 'saw', kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---xx', bass: '1-1-8-1-1-1-8-5-', bassTone: 'saw', comp: '--x---x---x---x-', compTone: 'stab', arp: '0123210123212321',
    a: { chords: 'Am7 FM7 G Em7', tune: ["6*3 1'*3 2'*2 3'*6 0*2", "3'*3 2'*3 1'*2 6*6 0*2", "2'*3 2'*1 3'*2 5'*2 3'*2 2'*4 0*2", "3'*6 2'*2 7*6 0*2", "3'*4 5'*2 7*8 0*2"] },
    b: { chords: 'FM7 G Em7 Am7', tune: ["6*2 6*2 1'*2 3'*4 2'*2 1'*4", "7*2 7*2 2'*2 5'*4 3'*2 2'*4", "5'*3 3'*3 2'*2 3'*8", "1'*3 6*3 5*2 6*8", "1'*3 2'*3 3'*2 6'*8"] } },
  harbour: { title: 'Last Ferry Glow', style: 'tropical house', bpm: 112, key: 58, lead: 'pluck', kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---x-', bass: '1--1--1---1-5---', bassTone: 'round', comp: 'x--x--x---x--x--', compTone: 'keys',
    a: { chords: 'FM7 G Em7 Am7', tune: ["0*2 5*2 1'*2 3'*2 2'*3 1'*3 6*2", "0*2 5*2 7*2 2'*2 1'*3 7*3 5*2", "0*2 5*2 7*2 3'*2 2'*3 7*3 5*2", "6*6 5*2 6*8", "1'*6 2'*2 3'*8"] },
    b: { chords: 'Dm7 Em7 FM7 G', tune: ["4'*4 3'*2 2'*4 1'*2 6*4", "5'*4 3'*2 2'*4 7*2 5*4", "6*4 1'*2 3'*4 1'*2 6*4", "2'*6 1'*2 7*8", "2'*4 3'*4 5'*8"] } },
  peak: { title: 'City Lights Below', style: 'slow synthwave', bpm: 92, key: 57, lead: 'saw', kick: 'x-------x-x-----', snare: '----x-------x---', hat: 'x-x-x-x-x-x-x-x-', bass: '1-1-1-1-1-1-1-1-', bassTone: 'saw', comp: 'x---------------', compTone: 'pad', arp: '0123012301230123',
    a: { chords: 'Am7 FM7 C G', tune: ["3'*8 2'*4 1'*4", "6*8 1'*4 2'*4", "3'*6 5'*2 3'*8", "2'*12 1'*2 2'*2", "2'*8 7*4 5*4"] },
    b: { chords: 'FM7 G Am7 Em7', tune: ["6*4 1'*4 4'*4 3'*4", "2'*6 5'*2 2'*8", "3'*4 1'*4 6*4 1'*4", "7*12 0*4", "7*6 2'*2 3'*8"] } },
  metro: { title: 'Doors Closing', style: 'electro', bpm: 128, key: 57, lead: 'chip', kick: 'x---x---x---x-x-', snare: '----x--g----x---', hat: '--x---x---x---x-', bass: '1-81-81-1-81-815', bassTone: 'saw', comp: '--x--x----x--x--', compTone: 'stab',
    a: { chords: 'Am7 Am7 FM7 G', tune: ["6*2 6*1 6*1 1'*2 6*2 3'*2 1'*2 2'*2 1'*2", "6*2 6*1 6*1 1'*2 6*2 5*2 3*2 5*2 0*2", "6*2 6*1 6*1 1'*2 3'*2 4'*2 3'*2 1'*2 6*2", "7*4 2'*4 5*6 0*2", "2'*4 5'*4 7*8"] },
    b: { chords: 'Dm7 Am7 FM7 Em7', tune: ["4'*3 3'*3 2'*2 1'*4 6*4", "3'*3 2'*3 1'*2 6*8", "6*3 1'*3 3'*2 4'*4 3'*4", "2'*6 7*2 5*8", "3'*6 2'*2 7*8"] } },
  // ---------- Tokyo ----------
  asakusa: { title: 'Lantern Skip', style: 'bright J-pop', bpm: 140, key: 60, lead: 'bell', kick: 'x--x--x-x--x--x-', snare: '----x-------x---', hat: 'x-x-x-x-x-x-x-x-', bass: '1-1-1-1-1-1-5-8-', bassTone: 'round', comp: 'x-----x---x-----', compTone: 'keys', arp: '02120212',
    a: { chords: 'C G Am7 Em7', tune: ["3'*3 5'*3 3'*2 2'*2 1'*2 2'*2 3'*2", "2'*3 5*3 7*2 2'*6 0*2", "1'*3 3'*3 1'*2 6*2 7*2 1'*2 2'*2", "7*6 5*2 3*6 0*2", "7*4 2'*4 5'*6 0*2"] },
    b: { chords: 'FM7 G Em7 Am7', tune: ["6*2 1'*2 3'*2 4'*2 3'*4 1'*4", "2'*2 2'*2 3'*2 2'*2 5'*4 2'*4", "3'*2 3'*2 2'*2 3'*2 5'*4 3'*4", "1'*6 7*2 6*8", "6*2 1'*2 3'*4 6'*8"] } },
  shibuya: { title: 'Scramble at Midnight', style: 'city pop', bpm: 116, key: 58, lead: 'brass', kick: 'x---x---x---x---', snare: '----x-------x--g', hat: 'x-xxx-xxx-xxx-xx', bass: '1--1-81---1-5-81', bassTone: 'round', comp: '--x--x----x--x--', compTone: 'keys',
    a: { chords: 'FM7 E7 Am7 C7', tune: ["0*2 1'*2 3'*2 1'*2 6*3 1'*3 0*2", "7*3 #5*3 3*2 7*6 0*2", "0*2 1'*2 6*2 1'*2 3'*3 5'*3 3'*2", "3'*4 2'*2 1'*2 5*6 0*2", "5'*6 3'*2 1'*8"] },
    b: { chords: 'Dm7 G7 CM7 Am7', tune: ["4'*4 3'*2 4'*2 6'*4 4'*4", "5'*4 4'*2 3'*2 2'*6 0*2", "3'*4 2'*2 3'*2 5'*4 3'*4", "1'*8 6*6 0*2", "1'*4 3'*4 6'*6 0*2"] } },
  tower: { title: 'Red Tower Drive', style: 'synthwave', bpm: 104, key: 57, lead: 'saw', kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---x-', bass: '1111111111111111', bassTone: 'saw', comp: 'x-------x-------', compTone: 'pad', arp: '0--1--2--3--2-1-',
    a: { chords: 'Am C G FM7', tune: ["6*4 3'*4 2'*2 1'*2 2'*4", "3'*4 5*4 1'*6 0*2", "2'*4 7*4 5*2 7*2 2'*4", "1'*8 6*8", "1'*4 3'*4 6'*8"] },
    b: { chords: 'FM7 G Am7 C', tune: ["4'*6 3'*2 1'*8", "5'*6 4'*2 2'*8", "3'*4 6'*4 5'*4 3'*4", "5'*8 3'*8", "1''*8 5'*8"] } },
  subway: { title: 'Rush Hour Run', style: 'chiptune techno', bpm: 138, key: 57, lead: 'chip', kick: 'x---x---x---x---', snare: '----x-------x-g-', hat: '--x---x---x---x-', bass: '--1---1---1---1-', bassTone: 'saw', comp: '---x---x---x--x-', compTone: 'stab', arp: '0213021302130213',
    a: { chords: 'Am7 Am7 Dm7 Em7', tune: ["3'*1 0*1 3'*1 0*1 6*2 3'*2 2'*2 1'*2 2'*2 6*2", "3'*1 0*1 3'*1 0*1 6*2 3'*2 5'*2 3'*2 2'*2 1'*2", "4'*1 0*1 4'*1 0*1 2'*2 4'*2 3'*2 2'*2 1'*2 2'*2", "3'*4 2'*4 7*6 0*2", "7*2 2'*2 3'*2 5'*2 7'*6 0*2"] },
    b: { chords: 'FM7 G Am7 Am7', tune: ["1'*2 4'*2 3'*2 1'*2 6*4 1'*4", "2'*2 5'*2 4'*2 2'*2 7*4 2'*4", "3'*2 6'*2 5'*2 3'*2 1'*4 3'*4", "6*12 0*4", "6*4 1'*4 3'*6 0*2"] } },
  // ---------- New York ----------
  brooklyn: { title: 'Stoop Season', style: 'boom-bap hip-hop', bpm: 92, key: 60, lead: 'keys', swing: 0.3, kick: 'x--x------x--x--', snare: '----x--g----x---', hat: 'x-x-x-x-x-x-x-xx', bass: '1--1------5--8--', bassTone: 'sub', comp: 'x-----x---------', compTone: 'keys',
    a: { chords: 'Dm9 G7 CM7 Am7', tune: ["0*2 4*2 6*2 1'*2 3'*3 1'*3 6*2", "7*3 5*3 4*2 5*4 0*4", "0*2 3*2 5*2 7*2 2'*3 7*3 5*2", "6*6 5*2 3*4 0*4", "1'*3 2'*3 3'*2 1'*6 0*2"] },
    b: { chords: 'FM7 Em7 Dm7 G7', tune: ["1'*4 6*2 1'*2 3'*6 0*2", "2'*4 7*2 5*2 3*6 0*2", "4*2 6*2 1'*2 2'*2 4'*4 1'*4", "2'*6 7*2 5*6 0*2", "7*2 1'*2 2'*4 5'*6 0*2"] } },
  times: { title: 'Curtain Up', style: 'disco funk', bpm: 120, key: 57, lead: 'brass', kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---x-', bass: '1-8-1-8-1-8-5-8-', bassTone: 'round', comp: '--xx--x---xx--x-', compTone: 'stab',
    a: { chords: 'Am7 Dm7 G7 CM7', tune: ["6*2 0*1 6*1 1'*2 3'*4 2'*2 1'*4", "4'*2 0*1 4'*1 3'*2 2'*4 1'*2 6*4", "7*2 0*1 7*1 2'*2 5'*4 4'*2 2'*4", "3'*6 2'*2 5*6 0*2", "3'*2 5'*2 3'*2 2'*2 1'*6 0*2"] },
    b: { chords: 'FM7 G7 Em7 Am7', tune: ["6*3 1'*3 4'*2 3'*8", "7*3 2'*3 5'*2 4'*4 2'*4", "3'*3 5'*3 3'*2 2'*4 7*4", "1'*6 7*2 6*8", "1'*2 2'*2 3'*4 6'*8"] } },
  empire: { title: 'Hundred Floors Up', style: 'future bass ballad', bpm: 84, key: 58, lead: 'bell', kick: 'x-----x---x-----', snare: '--------x-------', hat: 'x-xxx-x-x-x-xxxx', bass: '1-----1---1-----', bassTone: 'sub', comp: 'x--x--x-x--x--x-', compTone: 'pad', arp: '0-1-2-3-2-1-2-3-',
    a: { chords: 'FM7 G Am7 C', tune: ["1'*6 3'*2 5'*8", "2'*6 7*2 5*8", "1'*4 3'*4 6'*6 5'*2", "5'*8 3'*8", "3'*4 2'*4 1'*8"] },
    b: { chords: 'Dm7 Am7 FM7 Gsus4', tune: ["4'*8 3'*4 2'*4", "3'*8 1'*4 6*4", "1'*4 4'*4 6'*8", "5'*8 2'*8", "5'*4 1''*4 2''*8"] } },
  clark: { title: 'Express Track', style: 'breakbeat', bpm: 134, key: 55, lead: 'saw', kick: 'x-x-------xx----', snare: '----x--g-g--x--g', hat: 'x-x-x-x-x-x-x-x-', bass: '1--1--8---1--5--', bassTone: 'saw', comp: 'x-----x---------', compTone: 'stab', arp: '0-2-1-3-0-2-1-3-',
    a: { chords: 'Am7 FM7 Dm7 Em7', tune: ["6*2 1'*1 2'*1 3'*2 0*2 3'*2 2'*2 1'*4", "6*2 1'*1 3'*1 4'*2 0*2 3'*2 1'*2 6*4", "4'*2 3'*1 2'*1 1'*2 0*2 2'*2 4'*2 6'*4", "5'*4 3'*2 2'*2 7*6 0*2", "7*2 2'*2 3'*4 5'*6 0*2"] },
    b: { chords: 'FM7 G Am7 Am7', tune: ["6'*3 5'*3 3'*2 1'*8", "5'*3 4'*3 2'*2 7*8", "1'*2 3'*2 6'*4 5'*2 3'*2 1'*4", "6*12 0*4", "3'*4 1'*4 6*6 0*2"] } },
};
const DEG = [0, 0, 2, 4, 5, 7, 9, 11], ROOT: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const QUAL: Record<string, number[]> = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], M7: [0, 4, 7, 11], m7: [0, 3, 7, 10], m9: [0, 3, 7, 10, 14], sus4: [0, 5, 7] };
export interface Note { at: number; len: number; midi: number }
export interface Chord { root: number; tones: number[] }
/** Unfolds a song into 20 bars: a a' b b' and a breakdown on part a's chords. */
export function parse(t: Tune): { notes: Note[]; chords: Chord[]; bars: number[]; total: number } {
  const lines: string[] = [], names: string[] = [];
  for (const p of [t.a, t.b]) for (const e of [3, 4]) { lines.push(p.tune[0], p.tune[1], p.tune[2], p.tune[e]); names.push(...p.chords.split(' ')); }
  names.push(...t.a.chords.split(' '));
  const notes: Note[] = [], bars: number[] = []; let at = 0;
  for (const bar of lines) {
    const from = at;
    for (const k of bar.split(' ')) { const m = /^(#?)([0-7])([',]*)(?:\*(\d+))?$/.exec(k); if (!m) throw new Error(`Bad note ${k}`); const len = +(m[4] ?? 4); if (m[2] !== '0') notes.push({ at, len, midi: t.key + DEG[+m[2]] + (m[1] ? 1 : 0) + 12 * (m[3].split("'").length - m[3].split(',').length) }); at += len; }
    bars.push(at - from);
  }
  const chords = names.map(n => { const q = QUAL[n.slice(1)]; if (!q) throw new Error(`Bad chord ${n}`); const root = t.key + ROOT[n[0]]; return { root, tones: q.map(i => { let m = root + i; while (m > t.key + 11) m -= 12; return m; }).sort((a, b) => a - b) }; });
  return { notes, chords, bars, total: names.length * 16 };
}
