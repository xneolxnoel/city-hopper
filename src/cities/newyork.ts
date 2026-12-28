import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Brooklyn -> East River -> Times Square -> rooftops below the Empire State Building. The hidden train is the 2/3 line, which really does join Clark St to Times Sq. */
export function newYork() {
  const b = new CityBuilder({ id: 'new-york', name: 'New York', zh: 'NYC', time: 260, cols: 394, mainCols: 336 });
  b.d.skin = { pigeon: 'rat', kite: 'gull', basket: 'trash', trolley: 'cart', tart: 'pizza', tea: 'coffee', fishball: 'bagel', ball: 'minibagel', postcard: 'postcardN', packet: 'apple', packet2: 'apple2', lantern0: 'signal0', lantern1: 'signal1' };
  b.d.zones = [
    { theme: 'brooklyn', x0: 0, x1: 116, name: 'Brooklyn', zh: '' },
    { theme: 'times', x0: 117, x1: 215, name: 'Times Square', zh: '' },
    { theme: 'empire', x0: 216, x1: 335, name: 'Empire State Building', zh: '' },
    { theme: 'clark', x0: 341, x1: 389, name: '2 and 3 trains', zh: '' },
  ];

  // ---------- 1. Brooklyn ----------
  b.ground(0, 30);
  b.decor('stoop0', 1); b.decor('maple', 8); b.decor('stoop1', 22.5);
  b.packet(13, 3); b.brick(16, 20, 3); b.packet(18, 3, 'fishball'); b.packet(18, 7, 'tart'); b.coins(23, 25, 1);
  b.enemy('pigeon', 22); b.enemy('pigeon', 27); b.crates(29, 1); b.crates(30, 2);

  // Sidewalk sheds: the green scaffolds over every New York pavement
  b.ground(34, 52); b.decor('maple', 48.5);
  b.ledge('shed', 36, 5, 3); b.ledge('shed', 41, 5, 6); b.ledge('shed', 47, 4, 3);
  b.coins(37, 39, 4); b.coins(42, 44, 7); b.coins(48, 49, 4); b.postcard(43, 9.6);
  b.enemy('basket', 44); b.enemy('pigeon', 49); b.crates(52, 1);

  b.ledge('sign', 54, 3, 2, 'DELI', '#8fe07a'); b.coins(54, 56, 4);
  b.ground(59, 76); b.checkpoint(60.5); b.decor('subIn', 70);
  b.brick(62, 66, 3); b.packet(64, 3, 'tea'); b.packet(63, 7); b.packet(65, 7);
  b.enemy('pigeon', 67); b.enemy('trolley', 75);

  // East River: rowing boats that sink under you, a commuter ferry, gulls
  b.liquid(77, 103, T.WATER);
  b.vehicle('sampan', 78.5, 3, 0, { mode: 'sink' }); b.coins(78, 80, 3); b.vehicle('sampan', 83.5, 3, 0, { mode: 'sink' }); b.coins(83, 85, 3);
  b.vehicle('nyferry', 87.5, 6, 2, { dx: 4.5, period: 7 }); b.coins(90, 95, 5); b.enemy('kite', 94, 6);
  b.vehicle('sampan', 99.5, 3, 0, { mode: 'sink' }); b.coins(99, 101, 3);
  b.ground(104, 116); b.packet(106, 3); b.packet(107, 3, 'fishball'); b.packet(108, 3);
  b.enemy('basket', 110); b.enemy('pigeon', 112); b.crates(113, 1); b.crates(114, 2); b.crates(115, 3); b.crates(116, 3);

  // ---------- 2. Times Square ----------
  b.ground(117, 134); b.checkpoint(118.5, 0, true); b.decor('shop0', 120); b.decor('subOut', 125);
  b.brick(129, 133, 3); b.packet(131, 3); b.packet(131, 7, 'tart'); b.enemy('pigeon', 130); b.enemy('basket', 133);
  // Broadway traffic: cab, bus, cab
  b.liquid(135, 160, T.ROAD);
  b.vehicle('cab', 135.5, 4, 0, { dx: 3, period: 5 }); b.vehicle('citybus', 143, 5, 2, { dx: 3, period: 6 }); b.vehicle('cab', 152.5, 4, 0, { dx: 3, period: 4.5, phase: 0.4 });
  b.ledge('sign', 139, 3, 5, 'PIZZA', '#ff8a5a'); b.ledge('sign', 145, 3, 6, 'JAZZ', '#6fd8f0'); b.ledge('sign', 151, 3, 5, 'DINER', '#ff6fb0');
  b.coins(139, 141, 6); b.coins(145, 147, 7); b.coins(151, 153, 6); b.enemy('kite', 158, 7);
  b.ground(161, 174); b.checkpoint(162.5); b.decor('shop1', 169.5);
  b.ledge('shed', 164, 5, 3); b.packet(166, 7, 'fishball'); b.packet(167, 7); b.coins(164, 168, 4); b.enemy('pigeon', 167); b.enemy('trolley', 172);
  // Open-top tour bus: it leaves when you board
  b.liquid(175, 202, T.ROAD);
  b.vehicle('tourbus', 175.5, 7, 2, { mode: 'ride', dx: 19.5, period: 7.5 });
  b.coins(181, 183, 4); b.coins(187, 189, 7); b.coins(193, 195, 4); b.enemy('kite', 199, 4);
  b.ledge('sign', 187, 3, 5, 'HOTEL', '#ffd04a'); b.postcard(188, 9.4);
  b.ground(203, 215); b.checkpoint(204.5); b.decor('shop0', 207);
  b.packet(206, 3); b.packet(207, 3); b.enemy('basket', 209); b.enemy('pigeon', 212); b.crates(213, 1); b.crates(214, 2); b.crates(215, 3);

  // ---------- 3. Rooftops below the Empire State Building ----------
  b.ground(216, 228, 3); b.checkpoint(217.5, 3, true); b.decor('tank', 223.5, 3);
  b.packet(220, 6, 'tart'); b.packet(221, 6); b.enemy('pigeon', 224, 3); b.enemy('basket', 227, 3);
  b.ground(232, 240, 6); b.decor('vent', 237, 6); b.packet(235, 9); b.enemy('pigeon', 238, 6); b.coins(233, 236, 7);
  b.vehicle('gondola', 241.5, 3, 6, { dy: 5.5, period: 5.5 }); b.coins(242, 243, 14);
  b.ground(245, 257, 11); b.checkpoint(246.5, 11); b.decor('tank', 253.5, 11);
  b.brick(249, 253, 14); b.packet(251, 14, 'fishball'); b.enemy('pigeon', 252, 11); b.enemy('trolley', 256, 11);
  b.ledge('sign', 259, 3, 12, 'BAGEL', '#ffd04a'); b.ledge('sign', 264, 3, 12, 'DELI', '#8fe07a'); b.coins(259, 261, 13); b.coins(264, 266, 13); b.enemy('kite', 268, 15);
  b.ground(269, 277, 13); b.decor('vent', 270, 13); b.packet(272, 16, 'tea'); b.enemy('basket', 275, 13);
  b.vehicle('gondola', 278.5, 3, 13, { dx: 6, dy: 2, period: 6.5 }); b.coins(281, 285, 17); b.postcard(283, 18.6); b.enemy('kite', 292, 20);
  b.ground(288, 298, 15); b.decor('tank', 290, 15); b.packet(294, 18, 'fishball'); b.enemy('pigeon', 296, 15);
  b.ground(302, 335, 15); for (let i = 0; i < 5; i++) b.crates(304 + i, i + 1, 15); b.crates(309, 5, 15);
  b.decor('empireState', 319.5, 15);
  const top = (G - 15) * TS;
  b.d.goal = { x: 314 * TS + 6, top: top - 112, base: top, door: 322.9 * TS };

  // ---------- Bonus: the 2 and 3 trains, Clark St to Times Sq ----------
  for (let x = 340; x < 394; x++) { b.set(x, 12, T.GROUND); b.set(x, 13, T.GROUND); }
  b.ground(340, 393);
  for (let y = 12; y < 26; y++) for (const x of [340, 341, 388, 389, 390, 391, 392, 393]) b.set(x, y, T.GROUND);
  b.decor('clarkSt', 343, 4.6); b.decor('timesSq', 376, 4.6); b.decor('bench', 346); b.decor('bench', 376.5); b.decor('exit', 382);
  b.vehicle('nytrain', 349, 7, 2, { mode: 'ride', dx: 20, period: 7 });
  for (let i = 0; i < 5; i++) { const x = 355 + i * 4, h = [3, 5, 6, 5, 3][i]; b.coins(x, x + 2, h); b.coins(x + 1, x + 1, h + 1); }
  b.packet(351, 5, 'fishball'); b.postcard(368, 7.4); b.coins(378, 381, 1);
  b.d.warps = [
    { x: 70 * TS + 4, w: 40, y: G * TS, toX: 344 * TS, toY: G * TS, auto: false },
    { x: 383.5 * TS, w: 24, y: G * TS, toX: 126.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
