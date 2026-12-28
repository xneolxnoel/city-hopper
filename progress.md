Original prompt: a Super Mario Bros style game with famous world cities as backgrounds, starting with Hong Kong. User approved defaults with "go".

- `src/sim` rules (no rendering), `src/cities` level data, `src/art` procedural pixel art, `src/scene.ts` Phaser view, `src/audio.ts` synthesised sound.
- New city: copy `cities/hongkong.ts`, register in `cities/index.ts`, add its backdrop/decor art and a song. The title picker lists every registered city. `skin` in the city file swaps enemy, item and block art; Tokyo art is in `src/art/tokyo.ts`, New York in `src/art/newyork.ts`, London in `src/art/london.ts`, Beijing in `src/art/beijing.ts`, Paris in `src/art/paris.ts`. Raise `TILE` and the tileset width by 8 tiles per new zone theme.
- Layout parts: `bounce`, `belt`, `vent`, `slab`, `room`, `wheel`, `dragon`, `crumble`, `lamps`, `carve` in `cities/builder.ts`. Give each new city its own layout idea and underground shape.
- `npm run verify` searches real inputs to prove the level can be finished. `npm run build` then deploy `dist`.
- Preview hosting blocks browser storage, so scores last only for the current visit.
- Backquote key toggles the FPS readout.
- Lettering: Fusion Pixel font, SIL OFL 1.1 (public/FUSION-PIXEL-OFL.txt).
- Difficulty lives in `src/sim/difficulty.ts`; `npx tsx tools/solve.ts easy|normal|hard [hong-kong|tokyo|new-york|london|beijing|paris]` proves each level.
- Music: `src/music.ts`, each city's own out-of-copyright tunes on local instruments over modern beats (the user asked for both modern and suited to the city). `npx tsx tools/music.ts` checks bars and clashes. Do not transcribe released songs.
- Camera keeps the ground under the player in view (`floors` in scene.ts).
- A wheel or other timed ride must never be the only way over a deadly gap; add a plain second way.
- `solve.ts x beijing bonus climb` searches upward; the plain bonus search only heads right.
- Balloons (`mode: 'float'`) rise under a rider and wait about a second before sinking. `lamps` A and B alternate on `glow()` in `types.ts`; only place them over safe ground. Each Paris wall with a balloon also has iron steps.
