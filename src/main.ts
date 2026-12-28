import Phaser from 'phaser';
import '@fontsource/pixelify-sans/latin-500.css'; import '@fontsource/pixelify-sans/latin-600.css'; import '@fontsource/pixelify-sans/latin-700.css';
import './style.css';
import { GameScene, SCALE } from './scene';
import { Sound } from './audio';
import { TUNES } from './music';
import { Level, LEVELS } from './sim/difficulty';
import { CITIES } from './cities';
import { textW, zh } from './art/px';
import { Input, VIEW_H, VIEW_W } from './sim/types';

const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
const show = (id: string, on: boolean) => { $(id).hidden = !on; };
const sound = new Sound();
let state: 'title' | 'play' | 'pause' | 'over' | 'clear' = 'title';
let level: Level = 'normal', hearts = -1, placeT = 0, armed = false, tipUntil = 0, steamed = false;
let city = CITIES[0];
const best: Record<string, number> = {}, slot = () => `${city.id}/${level}`;

function lettering(c: HTMLCanvasElement, text: string, scale: number, color = '#111') {
  c.width = Math.max(1, textW(text)) * scale; c.height = 12 * scale; const g = c.getContext('2d')!;
  zh((x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, text, 0, 0, color, false, scale);
}
$('cities').insertAdjacentHTML('beforeend', CITIES.map((c, i) => `<label><input type="radio" name="city" value="${c.id}"${i ? '' : ' checked'}><span>${c.name}</span></label>`).join(''));
/** Puts the chosen city on the title plate, the passport stamp and the live background. */
function pickCity(id: string) {
  city = CITIES.find(c => c.id === id)!; const next = CITIES[(CITIES.indexOf(city) + 1) % CITIES.length];
  lettering($('t-zh'), city.zh, 3); lettering($('c-zh'), city.zh, 3, '#b3202b'); $('c-name').textContent = city.name; $('next').textContent = `Next: ${next.name}`; $('next').dataset.city = next.id;
  document.querySelector<HTMLInputElement>(`#cities input[value="${id}"]`)!.checked = true;
}
pickCity(city.id);
const set = (id: string, v: string) => { const e = $(id); if (e.textContent !== v) e.textContent = v; };

const scene = new GameScene({
  hud(s, lives) {
    set('h-score', String(s.score).padStart(6, '0')); set('h-coins', String(s.coins)); set('h-cards', `${s.postcards.length}/${scene.world.city.items.length}`); set('h-lives', String(lives)); set('h-time', String(Math.ceil(s.time)));
    if (s.hearts !== hearts) { hearts = s.hearts; const c = $<HTMLCanvasElement>('h-hearts'), n = scene.diff.hearts; c.width = n * 10 - 1; const g = c.getContext('2d')!; [54, 127, 127, 127, 62, 28, 8].forEach((bits, y) => { for (let i = 0; i < n; i++) for (let x = 0; x < 7; x++) if (bits >> x & 1) { g.fillStyle = i < hearts ? '#ff4a4f' : '#1b1a2e99'; g.fillRect(i * 10 + 1 + x, y, 1, 1); } }); c.setAttribute('aria-label', `${Math.max(0, hearts)} hearts`); }
    $('h-time').classList.toggle('low', s.time < 60);
    const w = scene.world, d = w.city.warps[0], near = s.mode === 'play' && s.p.grounded && s.p.x + 5 > d.x && s.p.x + 5 < d.x + d.w && Math.abs(s.p.y + s.p.h - d.y) < 2;
    // After eating a skewer, say how to throw until the first throw (10 seconds at most).
    if (s.p.balls !== armed) { armed = s.p.balls; tipUntil = armed ? s.tick + 600 : 0; }
    if (s.p.throwT > 0) tipUntil = 0;
    const tip = s.mode === 'play' && s.tick < tipUntil;
    const steam = s.mode === 'play' && !steamed && !near && w.city.vents.some(v => Math.abs(s.p.x + 5 - v.x - v.w / 2) < 90 && Math.abs(s.p.y + s.p.h - v.y) < 4); if (w.lifted && s.p.vy > 0) steamed = true;
    set('hint', steam ? 'Stand on the steam to float up' : near ? (coarse ? 'Tap Down to enter the station' : 'Press Down or S to enter the station') : coarse ? 'Tap Run to throw' : 'Press Shift to throw'); show('hint', (near || tip || steam) && state === 'play');
  },
  popup(t, x, y) { const e = document.createElement('span'); e.textContent = t; e.style.left = `${x * 100}%`; e.style.top = `${Math.max(0.16, y) * 100}%`; e.addEventListener('animationend', () => e.remove()); $('pops').append(e); },
  zone(z) { if (state !== 'play') return; const p = $('place'); lettering(p.querySelector('canvas')!, z.zh, 2); p.querySelector('canvas')!.hidden = !z.zh; p.querySelector('span')!.textContent = z.name; p.classList.add('on'); clearTimeout(placeT); placeT = window.setTimeout(() => p.classList.remove('on'), 2200); },
  over() { best[slot()] = Math.max(best[slot()] ?? 0, scene.world.s.score); sound.stop(); sound.fx('over'); set('o-text', `Score ${scene.world.s.score}. Best on ${LEVELS[level].name} ${best[slot()]}.`); go('over'); $('retry').focus(); },
  clear(s) {
    const isBest = s.score > (best[slot()] ?? 0); best[slot()] = Math.max(best[slot()] ?? 0, s.score);
    $('c-stats').innerHTML = [['Level', LEVELS[level].name], ['Score', s.score], ['Coins', s.coins], ['Postcards', `${s.postcards.length} of ${scene.world.city.items.length}`], ['Flag bonus', s.flagBonus], [isBest ? 'New best' : 'Best', best[slot()]]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join(''); go('clear'); $('next').focus();
  },
}, sound, CITIES[0].load);

new Phaser.Game({ type: Phaser.AUTO, parent: 'game', width: VIEW_W * SCALE, height: VIEW_H * SCALE, pixelArt: true, backgroundColor: '#4d8fb8', scene, banner: false, audio: { noAudio: true }, input: { keyboard: false, mouse: false, touch: false }, scale: { mode: Phaser.Scale.NONE } });

const coarse = matchMedia('(pointer: coarse)').matches;
function go(s: typeof state) {
  state = s; for (const id of ['title', 'pause', 'over', 'clear']) show(id, id === s); show('hud', s !== 'title'); show('b-pause', s === 'play');
  show('pad', coarse && s === 'play' || coarse && matchMedia('(orientation: portrait)').matches); document.body.classList.toggle('padded', coarse); if (s !== 'play') { clearInput(); if (s !== 'pause') $('place').classList.remove('on'); show('hint', false); }
}
const start = () => { sound.unlock(); sound.fx('ui'); sound.stop(); sound.song = ''; hearts = -1; armed = false; tipUntil = 0; steamed = false; level = document.querySelector<HTMLInputElement>('#levels input:checked')!.value as Level; scene.diff = LEVELS[level]; go('play'); scene.start(); (document.activeElement as HTMLElement)?.blur(); };
const pause = () => { if (state !== 'play') return; scene.running = false; sound.stop(); const tn = TUNES[sound.song]; $('tune').textContent = tn ? `Music: ${tn.title === tn.english ? tn.title : `${tn.title}, ${tn.english}`} (${tn.style})` : ''; go('pause'); $('resume').focus(); };
const resume = () => { if (state !== 'pause') return; go('play'); scene.running = true; if (scene.world.s.mode === 'play') sound.resume(); };
const mute = () => { sound.setMuted(!sound.muted); $('b-mute').textContent = sound.muted ? 'Sound off' : 'Sound on'; $('b-mute').setAttribute('aria-pressed', String(sound.muted)); };
$('play').onclick = $('retry').onclick = $('again').onclick = start; $('resume').onclick = resume; $('b-pause').onclick = pause; const home = () => { sound.stop(); go('title'); scene.toTitle(); document.querySelector<HTMLInputElement>('#levels input:checked')!.focus(); };
$('cities').addEventListener('change', e => { pickCity((e.target as HTMLInputElement).value); scene.setCity(city.load); });
$('next').onclick = () => { pickCity($('next').dataset.city!); scene.setCity(city.load); start(); };
$('quit').onclick = home; document.querySelectorAll<HTMLButtonElement>('.home').forEach(b => b.onclick = home); $('b-mute').onclick = e => { mute(); (e.currentTarget as HTMLElement).blur(); };

// Each action counts its holders, so a key and a touch button never cancel each other.
const KEYS: Record<string, keyof Input> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', KeyZ: 'jump', ShiftLeft: 'run', ShiftRight: 'run', KeyX: 'run' };
const held = new Map<string, keyof Input>();
const sync = () => { for (const k of ['left', 'right', 'down', 'jump', 'run'] as const) scene.input2[k] = [...held.values()].includes(k); };
function clearInput() { held.clear(); sync(); document.querySelectorAll('#pad .on').forEach(b => b.classList.remove('on')); }
addEventListener('keydown', e => {
  if (e.code === 'KeyP' || e.code === 'Escape') { state === 'pause' ? resume() : pause(); return; }
  if (e.code === 'KeyM') return mute(); if (e.code === 'Backquote') { $('fps').hidden = !$('fps').hidden; return; }
  if (state === 'title' && (e.code === 'Space' || e.code === 'Enter') && (document.activeElement === document.body || (document.activeElement as HTMLInputElement).type === 'radio')) { e.preventDefault(); return start(); }
  const k = KEYS[e.code]; if (k && state === 'play') { e.preventDefault(); if (!e.repeat) { held.set(e.code, k); sync(); } }
});
addEventListener('keyup', e => { if (held.delete(e.code)) sync(); });
document.querySelectorAll<HTMLButtonElement>('#pad button').forEach(b => {
  let at = 0, downs = 0; // even the quickest tap lasts three game steps
  const id = 'pad-' + b.dataset.k, off = () => { b.classList.remove('on'); const n = downs; setTimeout(() => { if (n === downs) { held.delete(id); sync(); } }, Math.max(0, 50 - (performance.now() - at))); };
  b.addEventListener('pointerdown', e => { e.preventDefault(); if (state !== 'play') return; b.setPointerCapture(e.pointerId); at = performance.now(); downs++; held.set(id, b.dataset.k as keyof Input); b.classList.add('on'); sync(); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, off); b.addEventListener('contextmenu', e => e.preventDefault());
});
addEventListener('blur', pause); document.addEventListener('visibilitychange', () => document.hidden && pause());
matchMedia('(orientation: portrait)').addEventListener('change', () => go(state));
setInterval(() => { if (!$('fps').hidden) $('fps').textContent = `FPS ${scene.game.loop.actualFps.toFixed(0)}`; }, 500);
go('title');

Object.assign(window, {
  advanceTime: (ms: number) => scene.advance(ms),
  render_game_to_text: () => { const s = scene.world.s, p = s.p; return JSON.stringify({ note: 'pixels, origin top-left, y down', city: city.id, state, mode: s.mode, tick: s.tick, lives: scene.lives, score: s.score, coins: s.coins, time: Math.ceil(s.time), checkpoint: s.checkpoint, postcards: s.postcards.length, player: { x: Math.round(p.x), y: Math.round(p.y), vx: Math.round(p.vx), big: p.big, balls: p.balls, tea: +p.tea.toFixed(1), grounded: p.grounded }, enemies: s.enemies.filter(e => Math.abs(e.x - p.x) < 250).map(e => [e.kind, Math.round(e.x), Math.round(e.y), e.state]) }); },
  __scene: scene, __Sound: Sound,
});
