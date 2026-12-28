/* Traditional and long-published melodies in numbered notation (簡譜). Accompaniment is generated in audio.ts.
   digit = scale degree, ' or , = octave up or down, *n = length in sixteenths (default 4), 0 = rest. */
export interface Tune { title: string; english: string; bpm: number; key: number; bar: number; lead: 'reed' | 'flute' | 'bowed' | 'pluck'; drums: 'march' | 'taiko' | 'light' | 'slow'; minor?: boolean; notes: string }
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
};
const DEG = [0, 0, 2, 4, 5, 7, 9, 11];
export interface Note { at: number; len: number; midi: number }
export function parse(t: Tune): { notes: Note[]; total: number; bars: number[] } {
  const notes: Note[] = [], bars: number[] = []; let at = 0;
  for (const bar of t.notes.split('|')) {
    const from = at;
    for (const k of bar.trim().split(/\s+/)) {
      const m = /^([0-7])([',]*)(?:\*(\d+))?$/.exec(k); if (!m) throw new Error(`Bad note ${k}`);
      const len = +(m[3] ?? 4); if (m[1] !== '0') notes.push({ at, len, midi: t.key + DEG[+m[1]] + 12 * ((m[2].split("'").length - 1) - (m[2].split(',').length - 1)) });
      at += len;
    }
    bars.push(at - from);
  }
  return { notes, total: at, bars };
}
