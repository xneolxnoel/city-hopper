/* Each city plays its own well-known, out-of-copyright tunes on local instruments over modern beats. Do not transcribe released songs.
   Notes: digit = scale degree, ' or , = octave up or down, # = sharp, *n = length in sixteenths (default 4), 0 = rest, - = hold.
   Beat patterns are one bar long; bass, comp and arp repeat within the bar. `key` is do (60 = C). Chords are chosen from the melody, or on `roots` read from the piano part. */
export type Lead = 'suona' | 'dizi' | 'erhu' | 'zither' | 'koto' | 'shamisen' | 'shakuhachi' | 'chip' | 'sax' | 'brass' | 'organ';
export interface Tune { title: string; english: string; style: string; bpm: number; key: number; bar: number; lead: Lead; place: 'hk' | 'jp' | 'ny'; swing: number; kick: string; snare: string; hat: string; bass: string; bassTone: 'round' | 'saw' | 'sub'; comp: string; compTone: 'pad' | 'stab' | 'keys' | 'zither'; arp: string; minor?: boolean; roots?: string; notes: string }
export const TUNES: Record<string, Tune> = {
  // Old instrumental piece, the Wong Fei-hung film theme. Checked against the Hong Kong Chinese Orchestra suona course score.
  street: { title: "將軍令", english: "The General's Command", style: "drum and bass", bpm: 158, key: 62, bar: 16, lead: 'suona', place: 'hk', swing: 0, kick: 'x---------x-----', snare: '----x-------x---', hat: 'x-x-x-x-x-x-x-xx', bass: '1--1--1---1-5-8-', bassTone: 'saw', comp: '--x---x---x---x-', compTone: 'stab', arp: '0123210123212321',
    notes: "6,*8 1*8 | 6, 1 6, 5, | 6,*2 6,*1 5,*1 6,*2 1*2 5, 3,*2 5,*2 | 6,*6 5,*2 6,*8 | 6,*8 1*8 | 6, 1 5, 6, | 2*2 2*1 3*1 2*2 1*2 2 5*2 3*2 | 2*6 1*2 2*8 | 3*8 1*8 | 2*8 5*8 | 3*8 2*8 | 3*8 1*8 | 2*2 3*1 2*1 1*2 2*2 6,*8 | 1*2 2*1 1*1 6,*2 1*2 5,*8 | 0 6, 1 2 | 1 6, 5,*8 | 6, 1 5,*8 | 5,*16 | 6, 1 6, 5, | 6,*16 | 1 2 1 6, | 5,*16 | 6, 1 5, 6, | 2*16 | 3 5 2 3 | 6*16 | 6 1' 6 5 | 6*16 | 6 1' 6 5 | 6*16 | 6 1' 6 5 | 3*16" },
  // Ren Guang (d. 1941), 1935. Principal melody only, second pass an octave higher.
  harbour: { title: "彩雲追月", english: "Colourful Clouds Chasing the Moon", style: "tropical house", bpm: 108, key: 60, bar: 16, lead: 'dizi', place: 'hk', swing: 0, kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---x-', bass: '1--1--1---1-5---', bassTone: 'round', comp: 'x--x--x---x--x--', compTone: 'zither', arp: '',
    notes: "5,*6 6,*2 1*2 2*2 3*2 5*2 | 6*16 | 6*2 1'*2 0*2 6*2 5*2 3*2 5*4 | 6*2 1'*2 0*2 6*2 5*2 3*2 5*4 | 6*2 1'*2 0*2 6*2 5*2 3*2 5*2 6*2 | 3*16 | 3*2 5*2 0*2 3*2 2*2 1*2 2*4 | 3*2 5*2 0*2 3*2 2*2 1*2 2*4 | 3*2 5*2 0*2 3*2 2*2 7,*2 5,*2 6,*2 | 1*16 | 5*6 6*2 1'*2 2'*2 3'*2 5'*2 | 6'*16 | 6'*2 1''*2 0*2 6'*2 5'*2 3'*2 5'*4 | 6'*2 1''*2 0*2 6'*2 5'*2 3'*2 5'*4 | 6'*2 1''*2 0*2 6'*2 5'*2 3'*2 5'*2 6'*2 | 3'*16 | 3'*2 5'*2 0*2 3'*2 2'*2 1'*2 2'*4 | 3'*2 5'*2 0*2 3'*2 2'*2 1'*2 2'*4 | 3'*2 5'*2 0*2 3'*2 2'*2 7*2 5*2 6*2 | 1'*16" },
  // From the old pipa suite 塞上曲; known in Hong Kong as the melody of 帝女花之香夭.
  peak: { title: "妝台秋思", english: "Autumn Thoughts by the Dressing Table", style: "Canto ballad with a slow trap beat", bpm: 80, key: 62, bar: 16, lead: 'erhu', place: 'hk', swing: 0, kick: 'x-----x---x-----', snare: '--------x-------', hat: 'x-x-x-xxx-x-xxx-', bass: '1-----1---1-----', bassTone: 'sub', comp: 'x---------------', compTone: 'pad', arp: '0-1-2-3-2-1-2-3-',
    notes: "0*6 6,*1 1*1 2*2 2*2 3*2 5*1 6*1 | 2*2 3*1 5*1 2*1 3*1 1*1 7,*1 6,*2 1*1 6,*1 5,*1 1*1 3,*1 5,*1 | 6,*1 6,*1 6,*1 6,*1 6,*2 6*1 5*1 3*2 6*2 5*1 6*1 5*1 3*1 | 6*8 5*2 6*1 1'*1 3*1 5*1 3*1 2*1 | 3*6 0*2 2*2 3*1 5*1 1*2 6,*1 1*1 | 2*6 0*2 3*2 5*1 6*1 2*2 3*1 5*1 | 1*4 0*2 2*1 3*1 1*2 2*1 3*1 6,*2 0*1 1*1 | 1*2 6,*2 1*1 6,*1 1*1 2*1 3*4 0*2 5*1 5*1 | 5*4 6*3 3*1 2*3 5*1 3*2 5*1 6*1 | 2*1 3*1 5*2 2*1 3*1 1*1 7,*1 6,*2 1*2 5,*2 3,*1 5,*1 | 6,*16" },
  // Yim Lo-lit (c. 1850-1930), published 1921. From the ABC transcription at moinejf.free.fr.
  metro: { title: "旱天雷", english: "Thunder in the Drought", style: "electro", bpm: 126, key: 62, bar: 16, lead: 'zither', place: 'hk', swing: 0, kick: 'x---x---x---x-x-', snare: '----x-------x--g', hat: '--x---x---x---x-', bass: '1-81-81-1-81-815', bassTone: 'saw', comp: '--x--x----x--x--', compTone: 'stab', arp: '',
    notes: "5,*4 5*4 5,*2 0*2 6*1 5*1 3*1 5*1 | 2*4 5,*4 2*2 0*2 0*4 | 5*6 6*2 7,*3 2*1 7,*2 6,*2 | 5,*4 5,*3 6,*1 5,*2 5*4 6*2 | 7,*3 2'*1 7*1 2'*1 7*1 6*1 5*2 1'*2 3*2 5*2 | 6*4 6*3 7*1 6*2 6*4 5*2 | 1*4 1*3 6,*1 1*2 2*2 6*1 5*1 3*1 5*1 | 2*2 0*2 2*2 0*2 2*2 0*2 0*4 | 0*2 1*2 0*2 1*2 0*2 1*2 0*2 1*2 | 0*2 2*2 2*3 3*1 2*2 2*4 3*2 | 5*4 1'*2 6*2 5*3 6*1 5*2 3*2 | 2*2 0*2 0*4 6,*3 1*1 2*1 5*1 3*1 2*1 | 7,*3 2*1 6,*2 1*2 5,*8 | 5,*4 0*2 6*2 5*3 6*1 1'*3 7*1 | 6*1 1'*1 6*1 5*1 4*2 3*2 5*6 6*2 | 5*3 6*1 1'*2 7*2 6*2 0*1 1'*1 6*1 1'*1 6*1 5*1 | 3*1 2*1 3*1 5*1 6*1 5*1 6*1 1'*1 5*6 6*2 | 5*2 5*4 1'*2 6*2 0*2 0*4 | 0*4 0*2 3*1 5*1 2*3 3*1 1*3 6,*1 | 2*3 3*1 6*1 1'*1 6*1 5*1 3*8 | 3*4 5*3 3*1 2*3 3*1 2*1 3*1 2*1 7,*1 | 6,*2 3*2 5,*2 6,*2 1*2 6,*2 5*1 2*1 3*1 7,*1 | 6,*2 5,*4 5*2 3*2 0*1 4*1 3*1 4*1 3*1 2*1 | 1*6 5*2 5,*1 5*1 5*1 5*1 5,*1 5*1 5*1 5*1 | 6,*3 1*1 2*1 5*1 3*1 2*1 7,*3 2*1 6,*1 5,*1 6,*1 1*1 | 5,*8 5,*4 6*1 5*1 3*1 5*1" },
  // Traditional; first printed 1888. Numbered notation at toea.com/sheet-music/sakura-sakura, agreeing with musicaviva.com.
  asakusa: { title: "さくらさくら", english: "Cherry Blossoms", style: "lo-fi hip-hop", bpm: 92, key: 60, bar: 16, lead: 'koto', place: 'jp', swing: 0.3, kick: 'x--x------x--x--', snare: '----x--g----x---', hat: 'x-x-x-x-x-x-x-xx', bass: '1--1------5--8--', bassTone: 'sub', comp: 'x-----x---------', compTone: 'keys', arp: '', minor: true,
    notes: "6 6 7*8 | 6 6 7*8 | 6 7 1' 7 | 6 7*2 6*2 4*8 | 3 1 3 4 | 3 3*2 1*2 7,*8 | 6 7 1' 7 | 6 7*2 6*2 4*8 | 3 1 3 4 | 3 3*2 1*2 7,*8 | 6 6 7*8 | 6 6 7*8 | 3 4 7*2 6*2 4 | 3*16" },
  // 東京節 (1918): Soeda Satsuki's comic Tokyo lyrics on Henry Clay Work's 1865 march. Melody from the score at gutenberg.org/files/21566.
  shibuya: { title: "東京節", english: "Tokyo Bushi", style: "J-pop", bpm: 134, key: 64, bar: 16, lead: 'shamisen', place: 'jp', swing: 0, kick: 'x---x---x---x---', snare: '----x-------x---', hat: 'x-xxx-xxx-xxx-xx', bass: '1-8-1-8-1-8-5-8-', bassTone: 'round', comp: '--x--x----x--x--', compTone: 'keys', arp: '',
    notes: "3*3 2*1 1*2 2*2 3*2 5,*2 5,*2 5,*2 | 6,*3 7,*1 1*2 2*2 1*8 | 3,*3 4,*1 5,*2 5,*2 6,*2 5,*2 6,*2 1*2 | 2*3 1*1 2*2 3*2 2*8 | 1*3 1*1 2*2 3*2 4*2 6,*2 6,*2 6,*2 | 5,*1 1*3 1*3 2*1 3*8 | 2*4 2*3 1*1 2*2 2*2 2*4 | 1*12 0*4 | 3*2 5*6 3*2 5*6 | 3*2 1*3 1*1 1*2 6,*2 1*6 | 3*2 5*6 3*2 5*6 | 3*2 2*3 2*1 2*2 5,*2 2*6 | 1*2 1*2 2*2 3*2 4*2 6,*2 6,*2 6,*2 | 5,*1 1*3 1*3 2*1 3*8 | 2*4 2*3 1*1 2*2 2*2 2*4 | 1*12 0*4" },
  // Taki Rentaro, 1901, in the familiar form without the sharp. ABC at forums.chiffandfipple.com/viewtopic.php?t=75533.
  tower: { title: "荒城の月", english: "Moon over the Ruined Castle", style: "synthwave", bpm: 88, key: 62, bar: 16, lead: 'shakuhachi', place: 'jp', swing: 0, kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---x-', bass: '1111111111111111', bassTone: 'saw', comp: 'x-------x-------', compTone: 'pad', arp: '0--1--2--3--2-1-', minor: true,
    notes: "3 3 6 7 | 1' 7 6*8 | 4 4 3 2 | 3*12 0 | 3 3 6 7 | 1' 7 6*8 | 4 2 3*6 3*2 | 6,*12 0 | 1 1 7, 6, | 4*6 4*2 3*8 | 2 3 4*6 4*2 | 3*12 0 | 3 3 6 7 | 1' 7 6*8 | 4 2 3*6 3*2 | 6,*12 0" },
  // 東京市街電車唱歌 (1905), Tamura Torazo (d. 1943): a tour of Tokyo by tram. Sol-fa at hiraq.la.coocan.jp/D4001.htm.
  subway: { title: "電車唱歌", english: "Tokyo Tram Song", style: "chiptune techno", bpm: 126, key: 64, bar: 16, lead: 'chip', place: 'jp', swing: 0, kick: 'x---x---x---x---', snare: '----x-------x-g-', hat: '--x---x---x---x-', bass: '--1---1---1---1-', bassTone: 'saw', comp: '---x---x---x--x-', compTone: 'stab', arp: '0213021302130213',
    notes: "1*3 1*1 6,*3 6,*1 5,*3 5,*1 1*3 1*1 | 2*3 3*1 2*3 1*1 2*6 0*2 | 3*3 3*1 1*3 1*1 6,*3 6,*1 5,*3 5,*1 | 1*3 1*1 3*3 2*1 1*6 0*2 | 5*3 5*1 5*3 5*1 3*3 3*1 5*3 5*1 | 1*3 1*1 2*3 2*1 3*6 0*2 | 5*3 5*1 6*3 6*1 3*3 3*1 5*3 5*1 | 1*3 1*1 3*3 2*1 1*6 0*2" },
  // Lawlor and Blake, 1894, chorus. Read from the original score, Levy Sheet Music Collection 143.165.
  brooklyn: { title: "The Sidewalks of New York", english: "The Sidewalks of New York", style: "jazz-hop waltz", bpm: 150, key: 60, bar: 12, lead: 'sax', place: 'ny', swing: 0, kick: 'x-----x-----', snare: '----x---x---', hat: 'x-x-x-x-x-x-', bass: '1-------5---', bassTone: 'round', comp: '----x---x---', compTone: 'keys', arp: '', roots: '1 1 5 1 4 4 1 1 4 4 1 3 2 2 5 5 1 2 3 1 4 4 1 1 4 4 1 4 2 5 1 1',
    notes: "5*12 | 3*12 | 2*12 | 1*12 | 2*8 1 | 6,*8 7, | 1*12 | -*8 1 | 1*8 1 | 2 1 6, | 5, 1*8 | 4*8 3 | 3 2*8 | 2*8 6, | 2*12 | -*8 0 | 3*8 5 | 2*8 3 | 1 3*8 | -*8 0 | 1*8 1 | 2 1 6, | 1*12 | -*8 0 | 1*8 1 | 2 1 6, | 5, 1*8 | 4*8 3 | 3 2*8 | 6,*8 7, | 1*12 | -*4 0*8" },
  // George M. Cohan, 1904, chorus. Read from the original score, Levy Sheet Music Collection 076.034.
  times: { title: "Give My Regards to Broadway", english: "Give My Regards to Broadway", style: "big-band house", bpm: 118, key: 60, bar: 16, lead: 'brass', place: 'ny', swing: 0.2, kick: 'x---x---x---x---', snare: '----x-------x---', hat: '--x---x---x---x-', bass: '1-8-5-8-', bassTone: 'round', comp: '--xx--x-', compTone: 'stab', arp: '', roots: '1 1 #5 5 2 5 1 5 1 1 5 5 2 2 5 5 1 1 #5 5 2 5 1 1 6 2 2 4 5 2 1 1',
    notes: "5*2 6 7*2 1' 2' | 1'*8 7*6 5*2 | 6*2 6*2 6*2 6*2 7 7 | 5*16 | 5*2 6 7*2 1' 6 | 7 1' 2'*2 7*2 6*2 5*2 | 1' 6 7 1' | 2'*10 0*6 | 5*2 6 7*2 1' 2' | 1'*8 7*6 5*2 | 6*2 6*2 6*2 6*2 7 7 | 5*14 0*2 | 3'*2 #1' 6*2 4' 3' | 2' #1' 2'*2 1'*2 2'*2 1'*2 | 3'*6 1'*2 1' 2' | 1'*10 0*6" },
  // Dvorak, 1893, Largo of the symphony he wrote in New York. Tune from abcmusicnotation.weebly.com, opening rhythm from tomus.app.
  empire: { title: "Largo, New World Symphony", english: "Largo, New World Symphony", style: "slow jazz with soft pads", bpm: 68, key: 61, bar: 16, lead: 'sax', place: 'ny', swing: 0.2, kick: 'x-----x---x-----', snare: '----x-------x---', hat: 'x-x-x-x-x-x-x-xx', bass: '1-----1---5-----', bassTone: 'sub', comp: 'x-------x-------', compTone: 'pad', arp: '0-1-2-3-2-1-2-3-',
    notes: "3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 5*3 3*1 2*8 | 3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 2*3 1*1 1*8 | 6*2 1'*2 1' 7*2 5*2 6 | 6*2 1'*2 7*2 5*2 6*8 | 6*2 1'*2 1' 7*2 5*2 6 | 6*2 1'*2 7*2 5*2 6*8 | 3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 5*3 3*1 2*8 | 3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 2*3 1*1 1*8" },
  // Norworth and Von Tilzer, 1908, chorus; the words were jotted down on the subway. Read from the original score, Levy 027.125a.
  clark: { title: "Take Me Out to the Ball Game", english: "Take Me Out to the Ball Game", style: "ballpark organ and breakbeat", bpm: 176, key: 62, bar: 12, lead: 'organ', place: 'ny', swing: 0, kick: 'x-------x---', snare: '----x-----g-', hat: 'x-x-x-x-x-x-', bass: '1-------5---', bassTone: 'saw', comp: '----x---x---', compTone: 'stab', arp: '', roots: '1 5 2 5 1 5 2 5 6 6 2 2 2 2 5 5 1 5 2 5 1 1 4 4 4 #5 5 1 2 5 1 1',
    notes: "1*8 1' | 6 5 3 | 5*12 | 2*12 | 1*8 1' | 6 5 3 | 5*12 | -*8 0 | 6 #5 6 | 3 4 5 | 6*8 4 | 2*12 | 6*8 6 | 6 7 1' | 2' 7 6 | 5 3 2 | 1*8 1' | 6 5 3 | 5*12 | 2*8 2 | 1*8 2 | 3 4 5 | 6*12 | -*4 6 7 | 1'*12 | 1'*12 | 1' 7 6 | 5 #4 5 | 6*12 | 7*12 | 1'*12 | -*4 0*8" },
};
const DEG = [0, 0, 2, 4, 5, 7, 9, 11];
export interface Note { at: number; len: number; midi: number }
export interface Chord { root: number; tones: number[] }
/** Tune plus a four-bar breakdown on its opening chords. */
export function parse(t: Tune): { notes: Note[]; chords: Chord[]; span: number; bars: number[]; tune: number; total: number } {
  const notes: Note[] = [], bars: number[] = []; let at = 0;
  for (const bar of t.notes.split(' | ')) {
    const from = at;
    for (const k of bar.split(' ')) {
      const m = /^(#?)([0-7-])([',]*)(?:\*(\d+))?$/.exec(k); if (!m) throw new Error(`Bad note ${k}`);
      const len = +(m[4] ?? 4); if (m[2] === '-') notes[notes.length - 1].len += len;
      else if (m[2] !== '0') notes.push({ at, len, midi: t.key + DEG[+m[2]] + (m[1] ? 1 : 0) + 12 * (m[3].split("'").length - m[3].split(',').length) });
      at += len;
    }
    bars.push(at - from);
  }
  const roots = t.roots?.split(' '), span = roots && t.bar === 16 ? 8 : t.bar, chords: Chord[] = [];
  const shapes = { M: [0, 4, 7], m: [0, 3, 7, 10], d: [0, 4, 7, 10] }, home = t.minor ? 9 : 0;
  const free: [number, keyof typeof shapes][] = t.minor ? [[9, 'm'], [2, 'm'], [5, 'M'], [4, 'm']] : [[0, 'M'], [9, 'm'], [5, 'M'], [7, 'M'], [2, 'm'], [4, 'm']];
  for (let i = 0; i * span < at; i++) {
    const a = i * span, z = a + span, k = roots?.[i], r = k ? DEG[+k.replace('#', '')] + (k[0] === '#' ? 1 : 0) : 0;
    const options = k ? (Object.keys(shapes) as (keyof typeof shapes)[]).filter(q => q !== 'd' || k === '5' || k === '2' || k === '6').map(q => [r, q] as [number, keyof typeof shapes]) : free;
    const rate = ([root, q]: [number, keyof typeof shapes]) => { const pcs = shapes[q].map(n => (root + n) % 12); let s = root === home ? 1 : 0; if (!k && chords.length && chords[chords.length - 1].root === t.key + root) s -= 1.2;
      for (const n of notes) { const d = Math.min(z, n.at + n.len) - Math.max(a, n.at); if (d <= 0) continue; const pc = (((n.midi - t.key) % 12) + 12) % 12; s += pcs.includes(pc) ? d * (n.at === a ? 1.4 : 1) : pcs.includes((pc + 11) % 12) || pcs.includes((pc + 1) % 12) ? -d * 1.3 : -d * 0.3; } return s; };
    const [root, q] = !k && z >= at ? [home, t.minor ? 'm' : 'M'] as [number, keyof typeof shapes] : options.reduce((b, c) => rate(c) > rate(b) ? c : b), low = t.key > 62 ? t.key - 12 : t.key;
    chords.push({ root: t.key + root, tones: shapes[q].map(n => { let m = low + root + n; while (m > low + 9) m -= 12; return m; }).sort((x, y) => x - y) });
  }
  chords.push(...chords.slice(0, 4 * t.bar / span));
  return { notes, chords, span, bars, tune: at, total: at + 4 * t.bar };
}
