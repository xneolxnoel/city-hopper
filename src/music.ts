/* Traditional and long-published melodies in numbered notation (簡譜). Accompaniment is generated in audio.ts.
   digit = scale degree, ' or , = octave up or down, *n = length in sixteenths (default 4), 0 = rest,
   # before a digit = sharp, - = hold the previous note. */
export interface Tune { title: string; english: string; bpm: number; key: number; bar: number; lead: 'reed' | 'flute' | 'bowed' | 'pluck'; drums: 'march' | 'taiko' | 'light' | 'slow'; minor?: boolean; /** Bass degree for each half bar (each bar in three-four time), read from the piano part. */ roots?: string; notes: string }
export const TUNES: Record<string, Tune> = {
  // Old instrumental piece, the Wong Fei-hung film theme. Checked against the Hong Kong Chinese Orchestra suona course score.
  street: { title: '將軍令', english: 'The General\'s Command', bpm: 172, key: 67, bar: 16, lead: 'reed', drums: 'march', notes:
    '6,*8 1*8 | 6, 1 6, 5, | 6,*2 6,*1 5,*1 6,*2 1*2 5, 3,*2 5,*2 | 6,*6 5,*2 6,*8 | 6,*8 1*8 | 6, 1 5, 6, | ' +
    '2*2 2*1 3*1 2*2 1*2 2 5*2 3*2 | 2*6 1*2 2*8 | 3*8 1*8 | 2*8 5*8 | 3*8 2*8 | 3*8 1*8 | ' +
    '2*2 3*1 2*1 1*2 2*2 6,*8 | 1*2 2*1 1*1 6,*2 1*2 5,*8 | 0 6, 1 2 | 1 6, 5,*8 | 6, 1 5,*8 | 5,*16 | ' +
    '6, 1 6, 5, | 6,*16 | 1 2 1 6, | 5,*16 | 6, 1 5, 6, | 2*16 | ' +
    '3 5 2 3 | 6*16 | 6 1\' 6 5 | 6*16 | 6 1\' 6 5 | 6*16 | ' +
    '6 1\' 6 5 | 3*16' },
  // Ren Guang (d. 1941), 1935. Principal melody only, second pass an octave higher.
  harbour: { title: '彩雲追月', english: 'Colourful Clouds Chasing the Moon', bpm: 104, key: 62, bar: 16, lead: 'flute', drums: 'light', notes:
    '5,*6 6,*2 1*2 2*2 3*2 5*2 | 6*16 | 6*2 1\'*2 0*2 6*2 5*2 3*2 5*4 | 6*2 1\'*2 0*2 6*2 5*2 3*2 5*4 | 6*2 1\'*2 0*2 6*2 5*2 3*2 5*2 6*2 | 3*16 | ' +
    '3*2 5*2 0*2 3*2 2*2 1*2 2*4 | 3*2 5*2 0*2 3*2 2*2 1*2 2*4 | 3*2 5*2 0*2 3*2 2*2 7,*2 5,*2 6,*2 | 1*16 | 5*6 6*2 1\'*2 2\'*2 3\'*2 5\'*2 | 6\'*16 | ' +
    '6\'*2 1\'\'*2 0*2 6\'*2 5\'*2 3\'*2 5\'*4 | 6\'*2 1\'\'*2 0*2 6\'*2 5\'*2 3\'*2 5\'*4 | 6\'*2 1\'\'*2 0*2 6\'*2 5\'*2 3\'*2 5\'*2 6\'*2 | 3\'*16 | 3\'*2 5\'*2 0*2 3\'*2 2\'*2 1\'*2 2\'*4 | 3\'*2 5\'*2 0*2 3\'*2 2\'*2 1\'*2 2\'*4 | ' +
    '3\'*2 5\'*2 0*2 3\'*2 2\'*2 7*2 5*2 6*2 | 1\'*16' },
  // From the old pipa suite 塞上曲; known in Hong Kong as the melody of 帝女花之香夭.
  peak: { title: '妝台秋思', english: 'Autumn Thoughts by the Dressing Table', bpm: 80, key: 67, bar: 16, lead: 'bowed', drums: 'slow', notes:
    '0*6 6,*1 1*1 2*2 2*2 3*2 5*1 6*1 | 2*2 3*1 5*1 2*1 3*1 1*1 7,*1 6,*2 1*1 6,*1 5,*1 1*1 3,*1 5,*1 | 6,*1 6,*1 6,*1 6,*1 6,*2 6*1 5*1 3*2 6*2 5*1 6*1 5*1 3*1 | 6*8 5*2 6*1 1\'*1 3*1 5*1 3*1 2*1 | 3*6 0*2 2*2 3*1 5*1 1*2 6,*1 1*1 | 2*6 0*2 3*2 5*1 6*1 2*2 3*1 5*1 | ' +
    '1*4 0*2 2*1 3*1 1*2 2*1 3*1 6,*2 0*1 1*1 | 1*2 6,*2 1*1 6,*1 1*1 2*1 3*4 0*2 5*1 5*1 | 5*4 6*3 3*1 2*3 5*1 3*2 5*1 6*1 | 2*1 3*1 5*2 2*1 3*1 1*1 7,*1 6,*2 1*2 5,*2 3,*1 5,*1 | 6,*16' },
  // Yim Lo-lit (c. 1850-1930), published 1921. From the ABC transcription at moinejf.free.fr.
  metro: { title: '旱天雷', english: 'Thunder in the Drought', bpm: 126, key: 67, bar: 8, lead: 'pluck', drums: 'light', notes:
    '5,*4 5*4 | 5,*2 0*2 6*1 5*1 3*1 5*1 | 2*4 5,*4 | 2*2 0*2 0*4 | 5*6 6*2 | 7,*3 2*1 7,*2 6,*2 | ' +
    '5,*4 5,*3 6,*1 | 5,*2 5*4 6*2 | 7,*3 2\'*1 7*1 2\'*1 7*1 6*1 | 5*2 1\'*2 3*2 5*2 | 6*4 6*3 7*1 | 6*2 6*4 5*2 | ' +
    '1*4 1*3 6,*1 | 1*2 2*2 6*1 5*1 3*1 5*1 | 2*2 0*2 2*2 0*2 | 2*2 0*2 0*4 | 0*2 1*2 0*2 1*2 | 0*2 1*2 0*2 1*2 | ' +
    '0*2 2*2 2*3 3*1 | 2*2 2*4 3*2 | 5*4 1\'*2 6*2 | 5*3 6*1 5*2 3*2 | 2*2 0*2 0*4 | 6,*3 1*1 2*1 5*1 3*1 2*1 | ' +
    '7,*3 2*1 6,*2 1*2 | 5,*8 | 5,*4 0*2 6*2 | 5*3 6*1 1\'*3 7*1 | 6*1 1\'*1 6*1 5*1 4*2 3*2 | 5*6 6*2 | ' +
    '5*3 6*1 1\'*2 7*2 | 6*2 0*1 1\'*1 6*1 1\'*1 6*1 5*1 | 3*1 2*1 3*1 5*1 6*1 5*1 6*1 1\'*1 | 5*6 6*2 | 5*2 5*4 1\'*2 | 6*2 0*2 0*4 | ' +
    '0*4 0*2 3*1 5*1 | 2*3 3*1 1*3 6,*1 | 2*3 3*1 6*1 1\'*1 6*1 5*1 | 3*8 | 3*4 5*3 3*1 | 2*3 3*1 2*1 3*1 2*1 7,*1 | ' +
    '6,*2 3*2 5,*2 6,*2 | 1*2 6,*2 5*1 2*1 3*1 7,*1 | 6,*2 5,*4 5*2 | 3*2 0*1 4*1 3*1 4*1 3*1 2*1 | 1*6 5*2 | 5,*1 5*1 5*1 5*1 5,*1 5*1 5*1 5*1 | ' +
    '6,*3 1*1 2*1 5*1 3*1 2*1 | 7,*3 2*1 6,*1 5,*1 6,*1 1*1 | 5,*8 | 5,*4 6*1 5*1 3*1 5*1' },
  // ---------- Tokyo ----------
  // Traditional; first printed 1888. Numbered notation at toea.com/sheet-music/sakura-sakura, agreeing with musicaviva.com.
  asakusa: { title: 'さくらさくら', english: 'Cherry Blossoms', bpm: 104, key: 60, bar: 16, lead: 'pluck', drums: 'light', minor: true, notes:
    '6 6 7*8 | 6 6 7*8 | 6 7 1\' 7 | 6 7*2 6*2 4*8 | 3 1 3 4 | 3 3*2 1*2 7,*8 | 6 7 1\' 7 | 6 7*2 6*2 4*8 | 3 1 3 4 | 3 3*2 1*2 7,*8 | 6 6 7*8 | 6 6 7*8 | 3 4 7*2 6*2 4 | 3*16' },
  // 東京節 (1918): Soeda Satsuki's comic Tokyo lyrics on Henry Clay Work's 1865 march. Melody from the score at gutenberg.org/files/21566.
  shibuya: { title: '東京節', english: 'Tokyo Bushi', bpm: 132, key: 67, bar: 16, lead: 'flute', drums: 'taiko', notes:
    '3*3 2*1 1*2 2*2 3*2 5,*2 5,*2 5,*2 | 6,*3 7,*1 1*2 2*2 1*8 | 3,*3 4,*1 5,*2 5,*2 6,*2 5,*2 6,*2 1*2 | 2*3 1*1 2*2 3*2 2*8 | 1*3 1*1 2*2 3*2 4*2 6,*2 6,*2 6,*2 | 5,*1 1*3 1*3 2*1 3*8 | 2*4 2*3 1*1 2*2 2*2 2*4 | 1*12 0*4 | ' +
    '3*2 5*6 3*2 5*6 | 3*2 1*3 1*1 1*2 6,*2 1*6 | 3*2 5*6 3*2 5*6 | 3*2 2*3 2*1 2*2 5,*2 2*6 | 1*2 1*2 2*2 3*2 4*2 6,*2 6,*2 6,*2 | 5,*1 1*3 1*3 2*1 3*8 | 2*4 2*3 1*1 2*2 2*2 2*4 | 1*12 0*4' },
  // Taki Rentaro, 1901, in the familiar form without the sharp. ABC at forums.chiffandfipple.com/viewtopic.php?t=75533.
  tower: { title: '荒城の月', english: 'Moon over the Ruined Castle', bpm: 84, key: 62, bar: 16, lead: 'bowed', drums: 'slow', minor: true, notes:
    '3 3 6 7 | 1\' 7 6*8 | 4 4 3 2 | 3*12 0 | 3 3 6 7 | 1\' 7 6*8 | 4 2 3*6 3*2 | 6,*12 0 | 1 1 7, 6, | 4*6 4*2 3*8 | 2 3 4*6 4*2 | 3*12 0 | 3 3 6 7 | 1\' 7 6*8 | 4 2 3*6 3*2 | 6,*12 0' },
  // 東京市街電車唱歌 (1905), Tamura Torazo (d. 1943): a tour of Tokyo by tram. Sol-fa at hiraq.la.coocan.jp/D4001.htm.
  subway: { title: '電車唱歌', english: 'Tokyo Tram Song', bpm: 100, key: 67, bar: 8, lead: 'pluck', drums: 'light', notes:
    '1*3 1*1 6,*3 6,*1 | 5,*3 5,*1 1*3 1*1 | 2*3 3*1 2*3 1*1 | 2*6 0*2 | 3*3 3*1 1*3 1*1 | 6,*3 6,*1 5,*3 5,*1 | 1*3 1*1 3*3 2*1 | 1*6 0*2 | ' +
    '5*3 5*1 5*3 5*1 | 3*3 3*1 5*3 5*1 | 1*3 1*1 2*3 2*1 | 3*6 0*2 | 5*3 5*1 6*3 6*1 | 3*3 3*1 5*3 5*1 | 1*3 1*1 3*3 2*1 | 1*6 0*2' },
  // ---------- New York ----------
  // Lawlor and Blake, 1894, chorus. Read from the original score, Levy Sheet Music Collection 143.165.
  brooklyn: { title: 'The Sidewalks of New York', english: 'The Sidewalks of New York', bpm: 168, key: 67, bar: 12, lead: 'reed', drums: 'light', roots: '1 1 5 1 4 4 1 1 4 4 1 3 2 2 5 5 1 2 3 1 4 4 1 1 4 4 1 4 2 5 1 1', notes:
    '5*12 | 3*12 | 2*12 | 1*12 | 2*8 1 | 6,*8 7, | 1*12 | -*8 1 | 1*8 1 | 2 1 6, | 5, 1*8 | 4*8 3 | 3 2*8 | 2*8 6, | 2*12 | -*8 0 | ' +
    '3*8 5 | 2*8 3 | 1 3*8 | -*8 0 | 1*8 1 | 2 1 6, | 1*12 | -*8 0 | 1*8 1 | 2 1 6, | 5, 1*8 | 4*8 3 | 3 2*8 | 6,*8 7, | 1*12 | -*4 0*8' },
  // George M. Cohan, 1904, chorus. Read from the original score, Levy Sheet Music Collection 076.034.
  times: { title: 'Give My Regards to Broadway', english: 'Give My Regards to Broadway', bpm: 116, key: 60, bar: 16, lead: 'reed', drums: 'march', roots: '1 1 #5 5 2 5 1 5 1 1 5 5 2 2 5 5 1 1 #5 5 2 5 1 1 6 2 2 4 5 2 1 1', notes:
    '5*2 6 7*2 1\' 2\' | 1\'*8 7*6 5*2 | 6*2 6*2 6*2 6*2 7 7 | 5*16 | 5*2 6 7*2 1\' 6 | 7 1\' 2\'*2 7*2 6*2 5*2 | 1\' 6 7 1\' | 2\'*10 0*6 | ' +
    '5*2 6 7*2 1\' 2\' | 1\'*8 7*6 5*2 | 6*2 6*2 6*2 6*2 7 7 | 5*14 0*2 | 3\'*2 #1\' 6*2 4\' 3\' | 2\' #1\' 2\'*2 1\'*2 2\'*2 1\'*2 | 3\'*6 1\'*2 1\' 2\' | 1\'*10 0*6' },
  // Dvorak, 1893, Largo of the symphony he wrote in New York. Tune from abcmusicnotation.weebly.com, opening rhythm from tomus.app.
  empire: { title: 'Largo, New World Symphony', english: 'Largo, New World Symphony', bpm: 66, key: 61, bar: 16, lead: 'bowed', drums: 'slow', notes:
    '3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 5*3 3*1 2*8 | 3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 2*3 1*1 1*8 | 6*2 1\'*2 1\' 7*2 5*2 6 | 6*2 1\'*2 7*2 5*2 6*8 | 6*2 1\'*2 1\' 7*2 5*2 6 | 6*2 1\'*2 7*2 5*2 6*8 | ' +
    '3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 5*3 3*1 2*8 | 3*3 5*1 5 3*3 2*1 1 | 2*3 3*1 2*3 1*1 1*8' },
  // Norworth and Von Tilzer, 1908, chorus; the words were jotted down on the subway. Read from the original score, Levy 027.125a.
  clark: { title: 'Take Me Out to the Ball Game', english: 'Take Me Out to the Ball Game', bpm: 184, key: 62, bar: 12, lead: 'pluck', drums: 'light', roots: '1 5 2 5 1 5 2 5 6 6 2 2 2 2 5 5 1 5 2 5 1 1 4 4 4 #5 5 1 2 5 1 1', notes:
    '1*8 1\' | 6 5 3 | 5*12 | 2*12 | 1*8 1\' | 6 5 3 | 5*12 | -*8 0 | 6 #5 6 | 3 4 5 | 6*8 4 | 2*12 | 6*8 6 | 6 7 1\' | 2\' 7 6 | 5 3 2 | ' +
    '1*8 1\' | 6 5 3 | 5*12 | 2*8 2 | 1*8 2 | 3 4 5 | 6*12 | -*4 6 7 | 1\'*12 | 1\'*12 | 1\' 7 6 | 5 #4 5 | 6*12 | 7*12 | 1\'*12 | -*4 0*8' },
};
export const DEG = [0, 0, 2, 4, 5, 7, 9, 11];
export interface Note { at: number; len: number; midi: number }
export function parse(t: Tune): { notes: Note[]; total: number; bars: number[] } {
  const notes: Note[] = [], bars: number[] = []; let at = 0;
  for (const bar of t.notes.split('|')) {
    const from = at;
    for (const k of bar.trim().split(/\s+/)) {
      const m = /^(#?)([0-7-])([',]*)(?:\*(\d+))?$/.exec(k); if (!m) throw new Error(`Bad note ${k}`);
      const len = +(m[4] ?? 4); if (m[2] === '-') notes[notes.length - 1].len += len;
      else if (m[2] !== '0') notes.push({ at, len, midi: t.key + DEG[+m[2]] + (m[1] ? 1 : 0) + 12 * ((m[3].split("'").length - 1) - (m[3].split(',').length - 1)) });
      at += len;
    }
    bars.push(at - from);
  }
  return { notes, total: at, bars };
}
