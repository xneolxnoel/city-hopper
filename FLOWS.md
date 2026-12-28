# Main flows
## Start and move
- Title, click Start. Expect Mong Kok nameplate, 3 hearts, 3 lives. Right arrow moves, Space jumps.
## Pause
- P or Pause freezes play; Resume continues.
## Station
- Down at the 地鐵 entrance leads underground; the far escalator returns to the street.
## Lose and retry
- Losing all lives shows "Game over"; Try again restarts.
## Finish
- Reaching the flag shows "City stamped" with totals.
## Phone
- Left, Down, Right, Run and Jump buttons work together.
# This change
- Every surface you can stand on or hit has a dark outline and light top; scenery behind is paler; no shop sits behind bricks or scaffolding.
- Three hits while small before losing a life. Checkpoints also in Mong Kok, mid-harbour, and by the tram.
# Change: ground view, Hong Kong music, difficulty
- Standing on scaffold, brick rows, tram roofs: the street or water below stays in view. The Peak too.
- Four districts play traditional tunes (see src/music.ts), at note values checked by tools/music.ts.
- Title offers Easy, Normal (default), Hard; hearts, lives and time match; Try again keeps the choice; Change level returns to title.
# Change: station scenery must not look like platforms
- 出口 and 地鐵 kiosks, the underground exit and the station wall have no bright horizontal bar; street lamps are pale. Yellow bamboo stays jump-through.
# Change: Tokyo and city choice
- Title has Hong Kong (default) and Tokyo; choosing one swaps the name plate and background straight away. Start plays the chosen city.
- Tokyo: Asakusa, Shibuya, Tokyo Tower plates; each has its own tune. 地下鉄 entrance: Down, ride the yellow train, exit comes out at Shibuya.
- Clear screen: Next goes to the other city, Play again repeats, Menu returns to the title. Best scores are kept per city and level.
# Change: throw message and WASD
- Eating a skewer shows "Press Shift to throw" (touch: "Tap Run to throw") until the first throw, 10 seconds at most. First skewer: Hong Kong third block of the first brick row; Tokyo block just after the first gate.
- Title lists arrows and WASD; A and D move, W jumps, S enters the station.
# Change: Mong Kok station
- Hong Kong underground: red mosaic wall, 旺角 / Mong Kok signs, line map, glass doors, grey pillars; nameplate reads Mong Kok Station. Nothing in the backdrop has a dark outline or light top edge. A very quick tap on Run still throws.

# Change: New York and the up arrow
- Title lists ↑, W and Space for jump. City choice now includes New York; Next runs Hong Kong, Tokyo, New York, then Hong Kong again.
- New York: Brooklyn, Times Square, Empire State Building plates, each with its own tune. SUBWAY entrance: Down, ride the silver train, exit comes out in Times Square.
- Postcard totals follow the city (3 in Hong Kong, 4 in Tokyo and New York).

# Change: different layouts, longer levels, modern music
- Hong Kong: awnings (red and white) bounce you to the scaffolds; one long harbour crossing; the Peak goes up, down and up. Station is three floors, going down.
- Tokyo: belts with yellow arrows carry you; low bricks to jump on the train roof; a climb up a shaft before the tower. Station: moving trains as stepping stones, belts overhead; falling onto the tracks is safe.
- New York: walk over Brooklyn Bridge; street steam lifts you to signs and roofs. Station: train below, walkway above.
- Time limits: Easy 500, Normal 330, Hard 230. Music is original (src/music.ts), checked by tools/music.ts.

# Change: the New York wall
- Holding Right from Times Square rides the steam to the first Empire State roof; two green sheds are a second way up. Steam never stops. Near the first steam: "Stand on the steam to float up", until used once.
- `solve.ts normal new-york nosteam` must pass; `tools/walk.ts` shows where holding right gets a newcomer.

# Change: Easy lives and city music
- Easy shows and starts with 5 hearts, 10 lives. Normal and Hard unchanged.
- Every area plays a tune from its own city; Pause names it, for example "將軍令, The General's Command (drum and bass)".

# Change: London and Beijing
- Title has five cities on one row (also on a 375px phone). Next runs Hong Kong, Tokyo, New York, London, Beijing, then Hong Kong again. Four postcards in every city.
- London: Notting Hill, Westminster, Tower Bridge plates. Three wheels turn clockwise; each has a plainer second way (taxi under the carousel, boat under the London Eye, trampoline under the lift wheel). Bridge halves rise and fall. TUBE entrance: Down, three round tunnels, exit comes out in Westminster.
- Beijing: 胡同, 故宫, 长城 plates. Dragons move in a wave; you can walk along them. Cracked stones fall about half a second after you stand on them and return after about three; every fall there lands on ground with a trampoline or steps back, never a lost life. 地铁 entrance: Down, climb four levels, exit at the top comes out by the palace.

# Change: Paris
- Title has six cities: one row on wide screens, two rows of three on an upright phone with Start just below the picture. Next runs ... Beijing, Paris, then Hong Kong.
- Paris: Montmartre, The Seine, Eiffel Tower. Stand on a balloon and it rises; hop off and it waits, then sinks. Gold and pink lamps take turns: solid when lit, flicker before going dark, a faint dotted outline when off. Missing a lamp always lands on ground.
- METRO entrance: Down, drop past the spiral stair at Abbesses, along the platform, up the steps or lift at Concorde, out beside the Seine.

# Change: story and new name
- Start: three opening pages (once a visit), then the city's reason (once per city), then play. Next, Back, Skip; Enter, Space, arrows and Escape also work. Try again and Play again go straight to play.
- Picking up a postcard shows Popo's words for about seven seconds without stopping play. Below the picture on upright phones.
- Postcards button (title, pause, finish): the chosen city's four cards. Missing ones are grey and say which area to search.
- All 24 found: the finish screen offers Take them home, then two ending pages, then the title. Found cards are remembered between visits where the browser allows it.
