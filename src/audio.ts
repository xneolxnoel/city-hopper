/* All sound is synthesised here: the tunes in music.ts plus effects. */
import { Lead, Note, parse, Tune, TUNES } from './music';
const N = (m: number) => 440 * 2 ** ((m - 69) / 12);
type Ready = Tune & ReturnType<typeof parse> & { list: Note[] };
const cache: Record<string, Ready> = {};
const ready = (k: string): Ready => { if (!cache[k]) { const p = parse(TUNES[k]); cache[k] = { ...TUNES[k], ...p, list: p.notes, notes: TUNES[k].notes } as unknown as Ready; } return cache[k]; };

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
      this.music = this.ctx.createGain(); this.music.gain.value = 0.72; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 6; lim.attack.value = 0.004; lim.release.value = 0.12; this.music.connect(lim).connect(this.master);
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
      const at = this.step % s.total, i = at % s.bar, late = i % 2 ? s.swing * dt : 0, t = this.next + late, ch = s.chords[Math.floor(at / s.span)], rest = at >= s.tune, left = s.total - at, build = left <= s.bar * 2;
      const pat = (p: string) => p[i % p.length];
      for (const n of s.list) if (n.at === at) this.lead(s.lead, N(n.midi), t, n.len * dt);
      // Drums: the kick drops out in the breakdown, then the snare rolls back in
      if (pat(s.kick) === 'x' && !rest) this.note(150, t, 0.2, 'sine', 0.7, m, 44);
      const sn = left <= s.bar && i % 2 === 0 ? 'x' : rest && !build ? '-' : pat(s.snare); if (sn !== '-') { this.hiss(t, sn === 'g' ? 0.05 : 0.15, sn === 'g' ? 0.05 : 0.18, 2200, m); if (sn === 'x') this.note(210, t, 0.09, 'triangle', 0.16, m, 130); }
      if (pat(s.hat) === 'x') this.hiss(t, i % 4 === 2 ? 0.07 : 0.03, 0.05, 7500, m);
      // A little local percussion: temple block and gong, taiko and clappers, finger snaps
      if (s.place === 'hk') { if (i === 3 || i === 6 || i === 10) this.note(920, t, 0.06, 'sine', 0.09, m, 700); if (at % (s.bar * 8) === 0) { this.hiss(t, 0.8, 0.06, 6000, m); this.note(392, t, 0.9, 'triangle', 0.09, m, 330); } }
      else if (s.place === 'jp') { if (at % (s.bar * 2) === s.bar * 2 - 4 || at % (s.bar * 2) === s.bar * 2 - 2 || at % (s.bar * 4) === 0) this.note(105, t, 0.34, 'sine', 0.5, m, 52); if (i === 6 || i === 14) this.note(1900, t, 0.04, 'triangle', 0.07, m, 1500); }
      else if (s.place === 'uk') { if (i % (s.bar === 12 ? 6 : 8) === 4) this.hiss(t, 0.04, 0.06, 5200, m), this.hiss(t + 0.012, 0.05, 0.05, 4200, m); if (at % (s.bar * 8) === 0) this.note(330, t, 1.6, 'sine', 0.08, m); }
      // Peking opera woodblock, small gong with a rising pitch, and cymbals
      else if (s.place === 'bj') { if (i === 0 || i === 6 || i === 10 || i === 12) this.note(1250, t, 0.05, 'triangle', 0.09, m, 1000); if (at % (s.bar * 4) === s.bar * 4 - 4) this.note(620, t, 0.4, 'triangle', 0.08, m, 760); if (at % (s.bar * 8) === 0) this.hiss(t, 0.6, 0.06, 6500, m); }
      else if (s.place === 'fr') { if (i % 4 === 2) this.hiss(t, 0.09, 0.05, 3800, m); if (at % (s.bar * 2) === s.bar) this.note(2640, t, 0.5, 'sine', 0.035, m); }
      else if (i % 8 === 4) this.hiss(t, 0.05, 0.1, 3600, m);
      // Bass, chords and arpeggio follow the chord
      const bs = pat(s.bass); if (bs !== '-' && (!rest || build)) { let r = ch.root - 24 + (bs === '8' ? 12 : bs === '5' ? 7 : 0); while (r < 31) r += 12; while (r > 54) r -= 12; const d = dt * (s.bassTone === 'sub' ? 3 : 1.7); if (s.bassTone === 'saw') this.synth('sawtooth', N(r), t, d, 0.2, 620, m, 6); else { this.note(N(r), t, d, 'triangle', 0.36, m); if (s.bassTone === 'round') this.synth('square', N(r), t, d, 0.05, 900, m); } }
      if (pat(s.comp) === 'x') { let len = 1; while (i + len < s.bar && s.comp[(i + len) % s.comp.length] !== 'x') len++; ch.tones.forEach((n, j) => { if (s.compTone === 'pad') { this.synth('sawtooth', N(n) * 1.004, t, len * dt, 0.03, 1500, m, 0, 0.03); this.synth('sawtooth', N(n) * 0.996, t, len * dt, 0.03, 1500, m, 0, 0.03); } else if (s.compTone === 'stab') this.synth('sawtooth', N(n + 12), t, dt * 1.3, 0.04, 2400, m, 3); else if (s.compTone === 'zither') this.string(N(n + 12), t + j * 0.018, 0.5, 0.075, m); else { this.note(N(n), t, Math.min(1.1, dt * Math.max(3, len)), 'sine', 0.085, m); this.note(N(n + 12), t, 0.25, 'triangle', 0.025, m); } }); }
      const ar = s.arp && pat(s.arp); if (ar && ar !== '-' && (rest || s.compTone === 'pad')) for (const out of [this.echo!, m]) this.note(N(ch.tones[+ar % ch.tones.length] + 12), t, dt * 1.8, s.place === 'jp' ? 'square' : 'triangle', (s.place === 'jp' ? 0.03 : 0.06) * (rest ? 1.7 : 1), out);
      else if (!s.arp && rest && i % 2 === 0) this.string(N(ch.tones[(i / 2) % ch.tones.length] + 12), t, 0.4, 0.09, this.echo!), this.string(N(ch.tones[(i / 2) % ch.tones.length] + 12), t, 0.4, 0.09, m);
      this.step++; this.next += dt;
    }
  }
  /** Plucked string: bright attack, quick fade. */
  private string(f: number, t: number, d: number, v: number, out: AudioNode) { this.note(f, t, d, 'triangle', v, out); this.synth('sawtooth', f, t, Math.min(d, 0.3), v * 0.5, 3600, out, 8); this.note(f * 2, t, d * 0.4, 'sine', v * 0.25, out); }
  /** Bowed or blown note: slides up into pitch, then vibrato; `air` adds breath. */
  private sing(w: OscillatorType, f: number, t: number, d: number, v: number, cut: number, q: number, slide: number, vib: number, att: number, air: number, out: AudioNode) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter(), body = c.createBiquadFilter(), end = t + d * 0.97; att = Math.min(att, d * 0.35);
    o.type = w; o.frequency.setValueAtTime(f * slide, t); o.frequency.exponentialRampToValueAtTime(f, t + att * 1.4); l.type = 'lowpass'; l.frequency.value = cut; body.type = 'peaking'; body.frequency.value = Math.min(2600, f * 2.2); body.Q.value = q; body.gain.value = 7;
    if (d > 0.3) { const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, t + 0.12); lg.gain.linearRampToValueAtTime(f * vib, t + 0.4); lfo.connect(lg).connect(o.frequency); lfo.start(t); lfo.stop(end + 0.03); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.linearRampToValueAtTime(v * 0.75, t + d * 0.7); g.gain.linearRampToValueAtTime(0.0001, end);
    o.connect(l).connect(body).connect(g).connect(out); o.start(t); o.stop(end + 0.02); if (air) this.hiss(t, Math.min(d, 0.22), air, 3200, out);
  }
  private lead(kind: Lead, f: number, t: number, d: number) {
    for (const [out, k] of [[this.music!, 1], [this.echo!, 0.45]] as [AudioNode, number][]) switch (kind) {
      case 'erhu': this.sing('sawtooth', f, t, d, 0.22 * k, 2200, 2, 0.965, 0.012, 0.06, 0, out); break;
      case 'dizi': this.sing('triangle', f, t, d, 0.24 * k, 5200, 1, 0.985, 0.007, 0.03, 0.02 * k, out); break;
      case 'suona': this.sing('square', f, t, d, 0.15 * k, 3600, 3, 0.97, 0.008, 0.02, 0, out); break;
      case 'shakuhachi': this.sing('triangle', f, t, d, 0.25 * k, 2800, 1, 0.955, 0.014, 0.09, 0.05 * k, out); break;
      case 'zither': this.string(f, t, Math.max(0.45, d), 0.29 * k, out); if (d > 0.4) this.string(f, t + d / 2, 0.3, 0.1 * k, out); break;
      case 'koto': this.string(f, t, Math.max(0.8, d), 0.3 * k, out); this.note(f * 1.02, t, 0.09, 'triangle', 0.1 * k, out, f); break;
      case 'shamisen': this.synth('sawtooth', f, t, Math.min(0.34, Math.max(0.16, d)), 0.3 * k, 3400, out, 10); this.hiss(t, 0.02, 0.07 * k, 2500, out); this.note(f, t, 0.22, 'triangle', 0.16 * k, out); break;
      case 'chip': this.synth('square', f, t, d * 0.85, 0.16 * k, 5200, out); break;
      case 'sax': this.sing('sawtooth', f, t, d, 0.16 * k, 1500, 2.5, 0.955, 0.009, 0.05, 0.012 * k, out); this.sing('square', f, t, d, 0.035 * k, 1300, 1, 0.955, 0.009, 0.05, 0, out); break;
      case 'brass': this.synth('sawtooth', f * 1.003, t, d * 0.9, 0.17 * k, 2100, out, 3, 0.02, true); this.synth('sawtooth', f * 0.997, t, d * 0.9, 0.17 * k, 2100, out, 3, 0.02, true); break;
      case 'harpsichord': for (const [h, v] of [[1, 0.2], [2, 0.08]]) this.synth('sawtooth', f * h, t, Math.min(0.7, Math.max(0.3, d)), v * k, 5200, out, 5); this.note(f, t, 0.5, 'triangle', 0.16 * k, out); break;
      // Bells ring on past the note, with the slightly off overtones that make them sound cast
      case 'bells': for (const [h, v, l] of [[0.5, 0.11, 1.9], [1, 0.28, 1.5], [1.2, 0.045, 0.9], [2, 0.09, 0.8], [2.76, 0.05, 0.4]]) this.note(f * h, t, Math.max(l, d * 1.1), 'sine', v * k, out); break;
      case 'fiddle': this.sing('sawtooth', f, t, d, 0.26 * k, 3400, 2, 0.98, 0.009, 0.03, 0, out); break;
      case 'banhu': this.sing('sawtooth', f, t, d, 0.26 * k, 2900, 3.5, 0.95, 0.013, 0.045, 0, out); break;
      case 'jinghu': this.sing('sawtooth', f, t, d, 0.26 * k, 4600, 4, 0.955, 0.016, 0.025, 0, out); break;
      // Musette tuning: reeds a hair apart, so held notes shimmer
      case 'accordion': for (const [h, v] of [[0.994, 0.16], [1, 0.18], [1.006, 0.16], [2, 0.06]]) this.synth('sawtooth', f * h, t, d * 0.96, v * k, 2600, out, 0, 0.025); break;
      case 'flute': this.sing('triangle', f * 2, t, d, 0.17 * k, 4200, 1, 0.99, 0.006, 0.05, 0.012 * k, out); this.sing('sine', f, t, d, 0.12 * k, 3000, 1, 0.99, 0.006, 0.05, 0, out); break;
      case 'piano': for (const [h, v, l] of [[1, 0.52, 2], [2, 0.16, 1.2], [3, 0.06, 0.7]]) this.note(f * h, t, Math.max(0.7, Math.min(l, d * 1.2)), h === 1 ? 'triangle' : 'sine', v * k, out); break;
      case 'pipa': this.string(f, t, Math.max(0.35, d), 0.28 * k, out); if (d > 0.4) for (let q = 1; q * 0.085 < d * 0.8; q++) this.string(f, t + q * 0.085, 0.14, 0.09 * k, out); break;
      case 'organ': for (const [h, v] of [[0.5, 0.05], [1, 0.12], [1.5, 0.03], [2, 0.07], [3, 0.03], [4, 0.03]]) this.synth('sine', f * h, t, d * 0.95, v * k, 8000, out, 0, 0.01, true); break;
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
      case 'crack': this.hiss(t, 0.09, 0.18, 1400, m); break;
      case 'crumble': this.hiss(t, 0.26, 0.24, 900, m); n(110, 0, 0.16, 'triangle', 0.2, 50); break;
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
