/* All sound is synthesised here: an original chip tune plus effects. */
const N = (m: number) => 440 * 2 ** ((m - 69) / 12);
type Song = { bpm: number; lead: (number | 0)[]; bass: number[]; wave: OscillatorType; hat: boolean };
// Eighth notes, 8 bars. 0 = rest. G major pentatonic, original melody.
const STREET: Song = { bpm: 152, wave: 'square', hat: true,
  lead: [74, 0, 71, 74, 76, 0, 74, 0, 71, 69, 67, 0, 69, 71, 0, 0, 72, 0, 76, 0, 79, 76, 74, 0, 71, 74, 69, 0, 0, 67, 69, 0, 74, 0, 71, 74, 79, 0, 76, 0, 81, 79, 76, 0, 74, 76, 0, 0, 72, 74, 76, 79, 0, 76, 74, 71, 69, 0, 71, 0, 67, 0, 0, 0],
  bass: [43, 50, 43, 50, 40, 47, 40, 47, 48, 43, 48, 43, 50, 45, 50, 45, 43, 50, 43, 50, 40, 47, 40, 47, 48, 43, 50, 45, 43, 50, 43, 38] };
const HARBOUR: Song = { bpm: 126, wave: 'triangle', hat: true,
  lead: [76, 0, 0, 79, 0, 0, 81, 0, 79, 0, 76, 0, 74, 0, 0, 0, 72, 0, 0, 76, 0, 0, 79, 0, 76, 74, 0, 72, 69, 0, 0, 0, 76, 0, 0, 79, 0, 0, 84, 0, 81, 0, 79, 0, 76, 0, 0, 0, 77, 0, 76, 0, 74, 0, 72, 0, 74, 0, 76, 0, 72, 0, 0, 0],
  bass: [48, 55, 48, 55, 45, 52, 45, 52, 41, 48, 41, 48, 43, 50, 43, 50, 48, 55, 48, 55, 45, 52, 45, 52, 41, 48, 43, 50, 48, 55, 48, 43] };
const PEAK: Song = { bpm: 140, wave: 'square', hat: true,
  lead: [69, 0, 72, 0, 76, 0, 0, 74, 72, 0, 74, 0, 69, 0, 0, 0, 67, 0, 69, 0, 72, 0, 0, 74, 76, 0, 79, 0, 76, 0, 0, 0, 81, 0, 79, 76, 0, 74, 76, 0, 74, 0, 72, 69, 0, 67, 69, 0, 72, 0, 74, 0, 76, 0, 79, 0, 76, 74, 72, 74, 69, 0, 0, 0],
  bass: [45, 52, 45, 52, 41, 48, 41, 48, 43, 50, 43, 50, 48, 55, 48, 55, 45, 52, 45, 52, 41, 48, 41, 48, 43, 50, 43, 50, 45, 52, 45, 40] };
const METRO: Song = { bpm: 116, wave: 'square', hat: false,
  lead: [57, 0, 60, 57, 0, 62, 0, 60, 0, 0, 55, 0, 57, 0, 0, 0, 57, 0, 60, 57, 0, 64, 0, 62, 0, 60, 0, 55, 57, 0, 0, 0],
  bass: [33, 33, 36, 33, 31, 31, 33, 33, 33, 33, 36, 33, 38, 36, 31, 33] };
const SONGS: Record<string, Song> = { street: STREET, harbour: HARBOUR, peak: PEAK, metro: METRO };

export class Sound {
  ctx?: AudioContext; master?: GainNode; music?: GainNode; noise?: AudioBuffer;
  muted = false; song = ''; step = 0; next = 0; timer = 0; playing = false; hurry = false;
  unlock() {
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); } catch { return; }
      this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.5; this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain(); this.music.gain.value = 0.42; this.music.connect(this.master);
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate / 2, this.ctx.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.timer = window.setInterval(() => this.tick(), 40);
    }
    void this.ctx.resume();
  }
  setMuted(m: boolean) { this.muted = m; if (this.ctx) this.master!.gain.setTargetAtTime(m ? 0 : 0.5, this.ctx.currentTime, 0.02); }
  play(song: string) { if (this.song === song && this.playing) return; this.song = song; this.step = 0; this.playing = true; this.next = (this.ctx?.currentTime ?? 0) + 0.06; }
  stop() { this.playing = false; }
  resume() { if (this.song && !this.playing) { this.playing = true; this.next = (this.ctx?.currentTime ?? 0) + 0.06; } }
  private tick() {
    if (!this.ctx || !this.playing) return;
    const s = SONGS[this.song]; if (!s) return; const dt = 30 / s.bpm / (this.hurry ? 1.3 : 1);
    if (this.next < this.ctx.currentTime - 0.2) this.next = this.ctx.currentTime + 0.05;
    while (this.next < this.ctx.currentTime + 0.14) {
      const l = s.lead[this.step % s.lead.length]; if (l) { this.note(N(l), this.next, dt * 0.95, s.wave, s.wave === 'triangle' ? 0.3 : 0.12, this.music!); }
      if (this.step % 2 === 0) this.note(N(s.bass[(this.step / 2) % s.bass.length]), this.next, dt * 1.5, 'triangle', 0.32, this.music!);
      if (s.hat) this.hiss(this.next, this.step % 4 === 2 ? 0.09 : 0.03, this.step % 4 === 2 ? 0.13 : 0.05, 5000, this.music!);
      this.step++; this.next += dt;
    }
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
