/* All sound is synthesised here: the tunes in music.ts plus effects. */
import { Chord, Lead, Note, parse, Tune, TUNES } from './music';
const N = (m: number) => 440 * 2 ** ((m - 69) / 12);
type Ready = Tune & { list: Note[]; chords: Chord[]; total: number };
const cache: Record<string, Ready> = {};
const ready = (k: string): Ready => { const t = TUNES[k]; if (!cache[k]) { const { notes, chords, total } = parse(t); cache[k] = { ...t, list: notes, chords, total }; } return cache[k]; };

export class Sound {
  ctx?: BaseAudioContext; master?: GainNode; music?: GainNode; echo?: GainNode; noise?: AudioBuffer;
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
      // One echo and a limiter shared by the band
      const delay = ctx.createDelay(1), back = ctx.createGain(), wet = ctx.createGain(); this.echo = ctx.createGain(); delay.delayTime.value = 0.36; back.gain.value = 0.32; wet.gain.value = 0.3; this.echo.connect(delay); delay.connect(back).connect(delay); delay.connect(wet).connect(this.music);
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
      const at = this.step % s.total, bar = at >> 4, i = at % 16, late = i % 2 ? (s.swing ?? 0) * dt : 0, t = this.next + late, ch = s.chords[bar], rest = bar >= 16, build = bar >= 18;
      for (const n of s.list) if (n.at === at) this.lead(s.lead, N(n.midi), t, n.len * dt);
      // Drums: kick drops out in the breakdown, snare rolls back in
      if (s.kick[i] === 'x' && !rest) this.note(150, t, 0.2, 'sine', 0.7, m, 44);
      const sn = build && bar === 19 && i % 2 === 0 ? 'x' : rest && !build ? '-' : s.snare[i]; if (sn !== '-') { this.hiss(t, sn === 'g' ? 0.05 : 0.15, sn === 'g' ? 0.05 : 0.2, 2200, m); if (sn === 'x') this.note(210, t, 0.09, 'triangle', 0.16, m, 130); }
      if (s.hat[i] === 'x') this.hiss(t, i % 4 === 2 ? 0.07 : 0.03, 0.055, 7500, m);
      if (at % 128 === 0 && !rest) this.hiss(t, 0.9, 0.09, 5000, m);
      // Bass, chords and arpeggio follow the chord of the bar
      const bs = s.bass[i]; if (bs !== '-' && (!rest || build)) { let r = ch.root - 24 + (bs === '8' ? 12 : bs === '5' ? 7 : 0); while (r < 31) r += 12; const d = dt * (s.bassTone === 'sub' ? 3 : 1.7); if (s.bassTone === 'saw') this.synth('sawtooth', N(r), t, d, 0.2, 620, m, 6); else { this.note(N(r), t, d, 'triangle', 0.36, m); if (s.bassTone === 'round') this.synth('square', N(r), t, d, 0.05, 900, m); } }
      if (s.comp[i] === 'x') { let len = 1; while (i + len < 16 && s.comp[i + len] !== 'x') len++; for (const n of ch.tones) { if (s.compTone === 'pad') { this.synth('sawtooth', N(n) * 1.004, t, len * dt, 0.035, 1500, m, 0, 0.03); this.synth('sawtooth', N(n) * 0.996, t, len * dt, 0.035, 1500, m, 0, 0.03); } else if (s.compTone === 'stab') this.synth('sawtooth', N(n + 12), t, dt * 1.3, 0.045, 2400, m, 3); else { this.note(N(n), t, Math.min(1.1, dt * Math.max(3, len)), 'sine', 0.085, m); this.note(N(n + 12), t, 0.25, 'triangle', 0.025, m); } } }
      const ar = s.arp?.[i % s.arp.length]; if (ar && ar !== '-' && (rest || s.compTone === 'pad')) this.note(N(ch.tones[+ar % ch.tones.length] + 12), t, dt * 1.8, 'square', rest ? 0.055 : 0.03, this.echo!), this.note(N(ch.tones[+ar % ch.tones.length] + 12), t, dt * 1.8, 'square', rest ? 0.055 : 0.03, m);
      this.step++; this.next += dt;
    }
  }
  private lead(kind: Lead, f: number, t: number, d: number) {
    for (const [out, k] of [[this.music!, 1], [this.echo!, 0.5]] as [AudioNode, number][]) {
      if (kind === 'pluck') { this.synth('sawtooth', f, t, Math.max(0.2, d * 0.7), 0.17 * k, 3200, out, 8); this.note(f, t, 0.35, 'sine', 0.13 * k, out); }
      else if (kind === 'saw') { this.synth('sawtooth', f * 1.003, t, d * 0.95, 0.09 * k, 2900, out, 0, 0.012, true); this.synth('sawtooth', f * 0.997, t, d * 0.95, 0.09 * k, 2900, out, 0, 0.012, true); }
      else if (kind === 'chip') this.synth('square', f, t, d * 0.85, 0.09 * k, 5200, out);
      else if (kind === 'keys') { this.note(f, t, Math.max(0.5, d), 'sine', 0.27 * k, out); this.note(f * 2, t, 0.3, 'triangle', 0.05 * k, out); this.note(f * 4, t, 0.07, 'sine', 0.05 * k, out); }
      else if (kind === 'bell') { this.note(f, t, Math.max(0.5, d), 'triangle', 0.24 * k, out); this.note(f * 3, t, 0.22, 'sine', 0.05 * k, out); }
      else { this.synth('sawtooth', f, t, d * 0.9, 0.13 * k, 1900, out, 3, 0.02, true); this.synth('square', f, t, d * 0.9, 0.04 * k, 1700, out, 0, 0.02, true); }
    }
  }
  /** Filtered oscillator with a soft start; `snap` opens the filter briefly for a plucked edge. */
  private synth(w: OscillatorType, f: number, t: number, d: number, v: number, cut: number, out: AudioNode, snap = 0, att = 0.006, vib = false) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(), q = c.createBiquadFilter(); o.type = w; o.frequency.setValueAtTime(f, t); q.type = 'lowpass'; q.Q.value = snap ? 3 : 0.7;
    q.frequency.setValueAtTime(snap ? cut * 1.8 : cut, t); if (snap) q.frequency.exponentialRampToValueAtTime(Math.max(180, cut * 0.35), t + Math.min(0.28, d));
    if (vib && d > 0.35) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.4; lg.gain.setValueAtTime(0, t + 0.15); lg.gain.linearRampToValueAtTime(f * 0.007, t + 0.4); l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d + 0.03); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(att, d * 0.3)); g.gain.setValueAtTime(v, t + d * 0.6); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(q).connect(g).connect(out); o.start(t); o.stop(t + d + 0.03);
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
      case 'spring': n(190, 0, 0.26, 'triangle', 0.4, 760); break;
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
