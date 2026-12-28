/* All sound is synthesised here: the tunes in music.ts plus effects. */
import { DEG, Note, parse, Tune, TUNES } from './music';
const N = (m: number) => 440 * 2 ** ((m - 69) / 12);
type Ready = Tune & { list: Note[]; total: number; bass: number[]; span: number };
const cache: Record<string, Ready> = {};
function ready(k: string): Ready {
  if (cache[k]) return cache[k];
  const t = TUNES[k], { notes, total } = parse(t), bass: number[] = [], span = t.bar === 12 ? 12 : 8, roots = t.roots?.split(' ');
  // Two bass notes a bar, following the melody between do, la and sol.
  for (let at = 0; at < total; at += span) {
    const k = roots?.[at / span]; if (k) { const d = DEG[+k.replace('#', '')] + (k[0] === '#' ? 1 : 0); bass.push(t.key + (d > 5 ? d - 12 : d) - 24 + (t.key < 65 ? 12 : 0)); continue; }
    const n = [...notes].reverse().find(q => q.at <= at + 1) ?? notes[0], d = (((n.midi - t.key) % 12) + 12) % 12;
    bass.push(t.minor ? (d === 4 || d === 11 ? t.key - 8 : d === 5 || d === 2 ? t.key - 7 : t.key - 3) - 24 + (t.key < 65 ? 12 : 0) : (d === 9 ? t.key - 3 : d === 2 || d === 7 || d === 11 ? t.key - 5 : t.key) - 24 + (t.key < 65 ? 12 : 0));
  }
  return cache[k] = { ...t, list: notes, total, bass, span };
}

export class Sound {
  ctx?: BaseAudioContext; master?: GainNode; music?: GainNode; noise?: AudioBuffer;
  muted = false; song = ''; step = 0; next = 0; timer = 0; playing = false; hurry = false;
  unlock() {
    if (!this.ctx) {
      try { this.setup(new AudioContext()); } catch { return; }
      this.timer = window.setInterval(() => this.tick(), 40);
    }
    void (this.ctx as AudioContext).resume();
  }
  setup(ctx: BaseAudioContext) {
      this.ctx = ctx;
      this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.8; this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain(); this.music.gain.value = 0.75; this.music.connect(this.master);
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate / 2, this.ctx.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  setMuted(m: boolean) { this.muted = m; if (this.ctx) this.master!.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.02); }
  play(song: string) { if (this.song === song && this.playing) return; this.song = song; this.step = 0; this.playing = true; this.next = (this.ctx?.currentTime ?? 0) + 0.06; }
  stop() { this.playing = false; }
  resume() { if (this.song && !this.playing) { this.playing = true; this.next = (this.ctx?.currentTime ?? 0) + 0.06; } }
  tick(ahead = 0.16) {
    if (!this.ctx || !this.playing || !TUNES[this.song]) return;
    const s = ready(this.song), dt = 15 / s.bpm / (this.hurry ? 1.25 : 1), m = this.music!;
    if (this.next < this.ctx.currentTime - 0.2) this.next = this.ctx.currentTime + 0.05;
    while (this.next < this.ctx.currentTime + ahead) {
      const at = this.step % s.total, t = this.next, beat = at % s.bar;
      for (const n of s.list) if (n.at === at) this.voice(s.lead, N(n.midi), t, n.len * dt);
      const root = s.bass[Math.floor(at / s.span)], on = at % s.span;
      if (on === 0) this.note(N(root), t, dt * (s.span - 1), 'triangle', 0.3, m);
      if (s.span === 12) { if (on === 4 || on === 8) { this.note(N(root + 12), t, dt * 3, 'triangle', 0.13, m); this.note(N(root + 19), t, dt * 3, 'triangle', 0.08, m); } }
      else if (on === 4) this.note(N(root + 12), t, dt * 3, 'triangle', 0.13, m);
      if (s.drums === 'march' || s.drums === 'taiko') {
        if (at % 8 === 0) this.note(105, t, 0.2, 'sine', 0.55, m, 48);
        if (beat === 12 || beat === 14) this.note(130, t, 0.12, 'sine', 0.32, m, 65);
        if (at % 4 === 0) this.block(t, beat === 0 ? 0.1 : 0.06);
        if (at % 64 === 0 && s.drums === 'march') this.gong(t);
      } else if (at % 4 === 0 && (s.drums === 'light' && s.span === 8 || beat === 0 || beat === 8 && s.span === 8)) this.block(t, beat === 0 ? 0.09 : 0.05);
      this.step++; this.next += dt;
    }
  }
  private block(t: number, v: number) { this.note(920, t, 0.06, 'sine', v, this.music!, 700); }
  private gong(t: number) { this.hiss(t, 0.7, 0.07, 6000, this.music!); this.note(392, t, 0.8, 'triangle', 0.09, this.music!, 330); }
  /** Lead instruments loosely after suona, dizi, gaohu and yangqin. */
  private voice(kind: Tune['lead'], f: number, t: number, d: number) {
    const m = this.music!;
    if (kind === 'pluck') { this.note(f, t, Math.max(0.28, d), 'triangle', 0.34, m); this.note(f * 2, t, 0.16, 'square', 0.05, m); return; }
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(), q = c.createBiquadFilter(), end = t + d * 0.96;
    o.type = kind === 'reed' ? 'square' : kind === 'flute' ? 'triangle' : 'sawtooth'; q.type = 'lowpass'; q.frequency.value = kind === 'reed' ? 3200 : kind === 'flute' ? 5000 : 2100;
    const v = kind === 'reed' ? 0.13 : kind === 'flute' ? 0.36 : 0.3, att = Math.min(kind === 'bowed' ? 0.045 : 0.018, d * 0.3);
    o.frequency.setValueAtTime(f * (kind === 'bowed' ? 0.985 : 1), t); o.frequency.linearRampToValueAtTime(f, t + att);
    if (d > 0.3) { const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * (kind === 'bowed' ? 0.011 : 0.006), t + 0.3); lfo.connect(lg).connect(o.frequency); lfo.start(t); lfo.stop(end + 0.03); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.linearRampToValueAtTime(v * 0.7, t + d * 0.6); g.gain.linearRampToValueAtTime(0.0001, end);
    o.connect(q).connect(g).connect(m); o.start(t); o.stop(end + 0.02);
  }
  private note(f: number, t: number, d: number, w: OscillatorType, v: number, out: AudioNode, to?: number) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(); o.type = w; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.02);
  }
  private hiss(t: number, d: number, v: number, f: number, out: AudioNode) {
    const c = this.ctx!, s = c.createBufferSource(), g = c.createGain(), q = c.createBiquadFilter(); s.buffer = this.noise!; q.type = f > 2000 ? 'highpass' : 'lowpass'; q.frequency.value = f;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d); s.connect(q).connect(g).connect(out); s.start(t); s.stop(t + d + 0.02);
  }
  fx(name: string) {
    if (!this.ctx) return; const t = this.ctx.currentTime, m = this.master!, n = (f: number, at: number, d: number, w: OscillatorType = 'square', v = 0.16, to?: number) => this.note(f, t + at, d, w, v, m, to);
    const arp = (ns: number[], gap: number, d: number, v = 0.15) => ns.forEach((k, i) => n(N(k), i * gap, d, 'square', v));
    switch (name) {
      case 'jump': n(300, 0, 0.16, 'square', 0.1, 640); break;
      case 'jumpbig': n(220, 0, 0.18, 'square', 0.11, 500); break;
      case 'coin': arp([86, 91], 0.06, 0.16, 0.11); break;
      case 'stomp': n(260, 0, 0.12, 'square', 0.2, 80); this.hiss(t, 0.08, 0.2, 1500, m); break;
      case 'kick': n(500, 0, 0.09, 'square', 0.16, 160); break;
      case 'bump': n(130, 0, 0.09, 'triangle', 0.35, 70); break;
      case 'break': this.hiss(t, 0.22, 0.35, 1800, m); n(180, 0, 0.12, 'square', 0.12, 60); break;
      case 'sprout': arp([62, 67, 71, 74, 79], 0.045, 0.09); break;
      case 'power': arp([67, 71, 74, 79, 83, 86], 0.055, 0.14); break;
      case 'postcard': arp([79, 83, 86, 91, 86, 91], 0.07, 0.2); break;
      case 'life': arp([72, 76, 79, 84, 88], 0.08, 0.2); break;
      case 'hurt': arp([64, 60, 55], 0.07, 0.12); break;
      case 'throw': n(700, 0, 0.09, 'square', 0.12, 260); break;
      case 'splash': this.hiss(t, 0.4, 0.4, 1200, m); break;
      case 'bell': n(1320, 0, 0.5, 'sine', 0.25); n(1320, 0.22, 0.6, 'sine', 0.25); break;
      case 'checkpoint': arp([74, 79, 83], 0.09, 0.22); break;
      case 'warp': arp([67, 64, 60, 55, 52], 0.08, 0.12); break;
      case 'tally': n(1200, 0, 0.03, 'square', 0.06); break;
      case 'flag': for (let i = 0; i < 12; i++) n(N(67 + i), i * 0.055, 0.07, 'square', 0.12); break;
      case 'die': arp([71, 77, 77, 76, 74, 72, 67, 60], 0.13, 0.17); break;
      case 'clear': arp([67, 71, 74, 79, 83, 86, 91], 0.12, 0.35); arp([55, 59, 62, 67, 71, 74, 79], 0.12, 0.35, 0.1); break;
      case 'over': arp([72, 67, 64, 69, 71, 69, 68, 70, 68, 67], 0.16, 0.24); break;
      case 'ui': n(880, 0, 0.05, 'square', 0.08); break;
    }
  }
}
