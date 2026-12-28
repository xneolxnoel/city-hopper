import Phaser from 'phaser';
import '@fontsource/pixelify-sans/latin-500.css'; import '@fontsource/pixelify-sans/latin-600.css'; import '@fontsource/pixelify-sans/latin-700.css';
import './style.css';
import { GameScene, SCALE } from './scene';
import { Sound } from './audio';
import { TUNES } from './music';
import { Level, LEVELS } from './sim/difficulty';
import { CITIES } from './cities';
import { textW, zh } from './art/px';
import { cardArt, storyArt } from './art/story';
import { CITY_STORY, ENDING, INTRO, Page } from './story';
import { Input, VIEW_H, VIEW_W } from './sim/types';

const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
const show = (id: string, on: boolean) => { $(id).hidden = !on; };
const sound = new Sound();
let state: 'title' | 'play' | 'pause' | 'over' | 'clear' | 'story' = 'title';
let level: Level = 'normal', hearts = -1, placeT = 0, noteT = 0, armed = false, tipUntil = 0, steamed = false;
let city = CITIES[0];
const best: Record<string, number> = {}, slot = () => `${city.id}/${level}`;

/** Cards found so far, kept between visits where the browser allows it. */
const SAVE = 'postcards-from-popo', PER_CITY = 4, ALL = CITIES.length * PER_CITY;
const found = new Set<string>();
try { for (const k of JSON.parse(localStorage.getItem(SAVE) ?? '[]') as string[]) if (CITIES.some(c => k.startsWith(c.id + '/'))) found.add(k); } catch { /* storage is off: this visit only */ }
const has = (id: string, i: number) => found.has(`${id}/${i}`);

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
const finale = () => found.size >= ALL && !ended;
let ended = false;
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
  card(i) {
    const k = `${city.id}/${i}`; found.add(k); try { localStorage.setItem(SAVE, JSON.stringify([...found])); } catch { /* this visit only */ }
    const n = $('note'); n.querySelector('b')!.textContent = `Popo wrote, ${scene.world.city.zones[i].name}`; n.querySelector('p')!.textContent = CITY_STORY[city.id].cards[i]; n.hidden = false; clearTimeout(noteT); noteT = window.setTimeout(() => { n.hidden = true; }, 7500);
  },
  over() { best[slot()] = Math.max(best[slot()] ?? 0, scene.world.s.score); sound.stop(); sound.fx('over'); set('o-text', `Score ${scene.world.s.score}. Best on ${LEVELS[level].name} ${best[slot()]}.`); go('over'); $('retry').focus(); },
  clear(s) {
    const isBest = s.score > (best[slot()] ?? 0); best[slot()] = Math.max(best[slot()] ?? 0, s.score);
    $('c-stats').innerHTML = [['Level', LEVELS[level].name], ['Score', s.score], ['Coins', s.coins], ['Postcards', `${s.postcards.length} of ${scene.world.city.items.length}`], ['Flag bonus', s.flagBonus], [isBest ? 'New best' : 'Best', best[slot()]]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join(''); $('next').textContent = finale() ? 'Take them home' : `Next: ${CITIES.find(c => c.id === $('next').dataset.city)!.name}`; go('clear'); $('next').focus();
  },
}, sound, CITIES[0].load);

new Phaser.Game({ type: Phaser.AUTO, parent: 'game', width: VIEW_W * SCALE, height: VIEW_H * SCALE, pixelArt: true, backgroundColor: '#4d8fb8', scene, banner: false, audio: { noAudio: true }, input: { keyboard: false, mouse: false, touch: false }, scale: { mode: Phaser.Scale.NONE } });

const coarse = matchMedia('(pointer: coarse)').matches;
function go(s: typeof state) {
  state = s; for (const id of ['title', 'pause', 'over', 'clear', 'story']) show(id, id === s); show('hud', s !== 'title' && s !== 'story'); show('b-cards', s !== 'play' && s !== 'story'); if (s !== 'play') show('note', false); show('b-pause', s === 'play');
  show('pad', coarse && s === 'play' || coarse && matchMedia('(orientation: portrait)').matches); document.body.classList.toggle('padded', coarse); if (s !== 'play') { clearInput(); if (s !== 'pause') $('place').classList.remove('on'); show('hint', false); }
}
const start = () => { sound.unlock(); sound.fx('ui'); sound.stop(); sound.song = ''; hearts = -1; armed = false; tipUntil = 0; steamed = false; level = document.querySelector<HTMLInputElement>('#levels input:checked')!.value as Level; scene.diff = LEVELS[level]; go('play'); scene.start(); (document.activeElement as HTMLElement)?.blur(); };
const pause = () => { if (state !== 'play') return; scene.running = false; sound.stop(); const tn = TUNES[sound.song]; $('tune').textContent = tn ? `Music: ${tn.title === tn.english ? tn.title : `${tn.title}, ${tn.english}`} (${tn.style})` : ''; go('pause'); $('resume').focus(); };
const resume = () => { if (state !== 'pause') return; go('play'); scene.running = true; if (scene.world.s.mode === 'play') sound.resume(); };
const mute = () => { sound.setMuted(!sound.muted); $('b-mute').textContent = sound.muted ? 'Sound off' : 'Sound on'; $('b-mute').setAttribute('aria-pressed', String(sound.muted)); };

/** Shows story pages one at a time, then carries on. Skip leaves at once. */
let pages: Page[] = [], at = 0, after = () => {};
const drawn = new Map<string, HTMLCanvasElement>();
function picture(art: string) {
  if (!drawn.has(art)) { const [id, i] = art.split('/'), c = CITIES.find(q => q.id === id); if (c) { const d = c.load(); drawn.set(art, cardArt(d, d.zones[+i].theme)); } else drawn.set(art, storyArt(art, CITIES[0].load())); }
  return drawn.get(art)!;
}
function turn(to: number) {
  if (to >= pages.length) return after(); at = Math.max(0, to); const p = pages[at], c = $<HTMLCanvasElement>('s-art'), src = picture(p.art);
  c.width = src.width; c.height = src.height; const g = c.getContext('2d')!; if (p.note?.startsWith('Not found')) g.filter = 'grayscale(1) contrast(.45) brightness(1.15)'; g.drawImage(src, 0, 0);
  show('s-zh', !!p.zh); if (p.zh) lettering($('s-zh'), p.zh, 2, '#b3202b'); show('s-note', !!p.note); $('s-note').textContent = p.note ?? ''; $('s-head').textContent = p.head; $('s-text').textContent = p.text;
  const last = at === pages.length - 1; $('s-next').textContent = last ? done : 'Next'; show('s-back', at > 0); show('s-skip', !last); $('s-next').focus({ preventScroll: true });
}
let done = 'Start';
function tell(p: Page[], end: string, skip: string, then: () => void) { pages = p; done = end; after = then; $('s-skip').textContent = skip; clearTimeout(noteT); go('story'); turn(0); }
$('s-next').onclick = () => { sound.fx('ui'); turn(at + 1); }; $('s-back').onclick = () => turn(at - 1); $('s-skip').onclick = () => after();
const arrive = (id: string): Page => { const c = CITIES.find(q => q.id === id)!; return { art: `${id}/0`, head: c.name, text: CITY_STORY[id].why }; };
/** The opening plays once a visit; each city gives its reason once. */
const told = new Set<string>();
function begin() {
  if (told.has(city.id)) return start(); const p = [...(told.size ? [] : INTRO), arrive(city.id)]; told.add(city.id);
  sound.unlock(); sound.fx('ui'); sound.play(city.load().zones[0].theme); tell(p, `Start in ${city.name}`, 'Skip', start);
}
/** This city's four cards. Missing ones say where to look. */
function album() {
  const back = state, z = city.load().zones, n = CITY_STORY[city.id].cards.filter((_, i) => has(city.id, i)).length;
  tell(CITY_STORY[city.id].cards.map((text, i) => has(city.id, i) ? { art: `${city.id}/${i}`, note: `${city.name}, card ${i + 1} of ${PER_CITY}`, head: z[i].name, text } : { art: `${city.id}/${i}`, note: `Not found yet, card ${i + 1} of ${PER_CITY}`, head: z[i].name, text: i === PER_CITY - 1 ? 'Popo hid this one down in the station.' : `Popo hid this one somewhere around ${z[i].name}.` }).map((p, i) => i ? p : { ...p, note: `${p.note}. ${n} here, ${found.size} of ${ALL} in all` }), 'Close', 'Close', () => { go(back); $('b-cards').focus(); });
}
$('b-cards').onclick = album;
$('play').onclick = begin; $('retry').onclick = $('again').onclick = start; $('resume').onclick = resume; $('b-pause').onclick = pause; const home = () => { sound.stop(); go('title'); scene.toTitle(); document.querySelector<HTMLInputElement>('#levels input:checked')!.focus(); };
$('cities').addEventListener('change', e => { pickCity((e.target as HTMLInputElement).value); scene.setCity(city.load); });
$('next').onclick = () => { if (finale()) { ended = true; sound.play('street'); return tell(ENDING, 'The end', 'Skip', home); } pickCity($('next').dataset.city!); scene.setCity(city.load); begin(); };
$('quit').onclick = home; document.querySelectorAll<HTMLButtonElement>('.home').forEach(b => b.onclick = home); $('b-mute').onclick = e => { mute(); (e.currentTarget as HTMLElement).blur(); };

// Each action counts its holders, so a key and a touch button never cancel each other.
const KEYS: Record<string, keyof Input> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', KeyZ: 'jump', ShiftLeft: 'run', ShiftRight: 'run', KeyX: 'run' };
const held = new Map<string, keyof Input>();
const sync = () => { for (const k of ['left', 'right', 'down', 'jump', 'run'] as const) scene.input2[k] = [...held.values()].includes(k); };
function clearInput() { held.clear(); sync(); document.querySelectorAll('#pad .on').forEach(b => b.classList.remove('on')); }
addEventListener('keydown', e => {
  if (state === 'story') { // a held key must not race through the pages
    if (e.repeat) e.preventDefault(); else if (e.code === 'Escape') after(); else if (e.code === 'ArrowRight') turn(Math.min(at + 1, pages.length - 1)); else if (e.code === 'ArrowLeft') turn(at - 1); else if (e.code === 'KeyM') mute(); else if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement === document.body) { e.preventDefault(); turn(at + 1); }
    return;
  }
  if (e.code === 'KeyP' || e.code === 'Escape') { state === 'pause' ? resume() : pause(); return; }
  if (e.code === 'KeyM') return mute(); if (e.code === 'Backquote') { $('fps').hidden = !$('fps').hidden; return; }
  if (state === 'title' && (e.code === 'Space' || e.code === 'Enter') && (document.activeElement === document.body || (document.activeElement as HTMLInputElement).type === 'radio')) { e.preventDefault(); return begin(); }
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
