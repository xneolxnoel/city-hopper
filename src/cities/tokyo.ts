import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Layout idea: a city that keeps moving. Conveyor belts, a train roof with things to jump, and a shaft to climb below Tokyo Tower. The hidden Ginza Line really does join Asakusa to Shibuya. */
export function tokyo() {
  const b = new CityBuilder({ id: 'tokyo', name: 'Tokyo', zh: '東京', time: 330, cols: 474, mainCols: 424 });
  b.d.skin = { pigeon: 'tanuki', kite: 'crow', basket: 'daruma', trolley: 'robot', tart: 'onigiri', tea: 'matcha', fishball: 'dango', ball: 'dangoball', postcard: 'postcardT', packet: 'fuku', packet2: 'fuku2' };
  b.d.zones = [
    { theme: 'asakusa', x0: 0, x1: 129, name: 'Asakusa', zh: '浅草' },
    { theme: 'shibuya', x0: 130, x1: 264, name: 'Shibuya', zh: '渋谷' },
    { theme: 'tower', x0: 265, x1: 423, name: 'Tokyo Tower', zh: '東京タワー' },
    { theme: 'subway', x0: 430, x1: 471, name: 'Ginza Line', zh: '銀座線' },
  ];

  // ---------- 1. Asakusa: a pagoda of gates, then belts over the temple pond ----------
  b.ground(0, 60); b.decor('stall0', 1); b.decor('stall1', 7.5); b.decor('sakura', 23.5);
  b.packet(14, 3); b.packet(18, 3); b.packet(19, 3, 'fishball'); b.packet(20, 3); b.enemy('pigeon', 24);
  b.ledge('torii', 29, 15, 3); b.ledge('torii', 32, 9, 7); b.ledge('torii', 34, 5, 11);
  b.coins(30, 42, 4); b.coins(33, 39, 8); b.coins(35, 37, 12); b.postcard(36, 14.8);
  b.enemy('basket', 41, 4); b.enemy('pigeon', 38, 8); b.enemy('pigeon', 35); b.enemy('basket', 44);
  b.decor('stoneLamp', 47); b.decor('sakura', 49); b.packet(53, 3, 'tart'); b.crates(58, 1); b.crates(59, 2); b.crates(60, 2);
  b.liquid(61, 81, T.WATER);
  b.belt(63, 68, 1, 1); b.coins(64, 67, 3); b.belt(72, 78, 2, -1); b.packet(74, 6); b.packet(75, 6); b.enemy('kite', 79, 6);
  b.ground(82, 100); b.checkpoint(83.5); b.brick(85, 89, 3); b.packet(87, 3, 'tea'); b.packet(87, 7); b.decor('subIn', 92); b.enemy('pigeon', 88); b.enemy('trolley', 99);
  b.liquid(101, 121, T.WATER);
  b.vehicle('yakata', 101.5, 6, 2, { dx: 4.5, period: 6.5 }); b.coins(104, 109, 5); b.enemy('kite', 114, 5);
  b.vehicle('sampan', 113.5, 3, 0, { mode: 'sink' }); b.coins(113, 115, 3); b.vehicle('sampan', 118, 3, 0, { mode: 'sink' });
  b.ground(122, 129); b.decor('sakura', 123); b.packet(125, 3); b.packet(126, 3, 'fishball'); b.enemy('basket', 128);

  // ---------- 2. Shibuya: high belts across the traffic, then the train roof ----------
  b.ground(130, 140); b.checkpoint(131.5, 0, true); b.decor('dog', 133); b.decor('subOut', 135.5); b.enemy('pigeon', 139);
  b.liquid(141, 186, T.ROAD);
  b.vehicle('taxi', 141.5, 4, 0, { dx: 3, period: 5 }); b.vehicle('bus', 149.5, 5, 2, { dx: 3, period: 6 });
  b.belt(159, 166, 4, 1); b.coins(160, 165, 6); b.belt(170, 177, 6, -1); b.coins(171, 176, 8); b.enemy('kite', 180, 10);
  b.vehicle('bus', 166, 5, 2, { dx: 4, period: 6, phase: 0.3 }); b.vehicle('taxi', 177, 4, 0, { dx: 4.5, period: 5 });
  b.ledge('sign', 180, 4, 5, 'カラオケ', '#ff5fa8'); b.coins(180, 183, 6); b.ledge('sign', 151, 4, 7, 'ラーメン', '#ffcc3d'); b.coins(151, 154, 8);
  b.ground(187, 198); b.checkpoint(188.5); b.brick(190, 194, 3); b.packet(192, 3, 'fishball'); b.enemy('basket', 194); b.enemy('pigeon', 197);
  // Train roof: low bricks come at you, so jump them
  b.liquid(199, 232, T.ROAD);
  b.vehicle('train', 199.5, 7, 2, { mode: 'ride', dx: 26, period: 10 });
  b.brick(210, 210, 2); b.coins(209, 211, 5); b.brick(217, 217, 2); b.brick(217, 217, 3); b.coins(216, 218, 6); b.brick(224, 224, 2); b.coins(223, 225, 5);
  b.ledge('sign', 212, 3, 6, '喫茶店', '#8fe07a'); b.postcard(213, 10.4);
  b.ground(233, 239); b.checkpoint(234.5); b.packet(237, 3);
  b.ground(240, 250, 3); b.belt(241, 249, 2, -1); b.enemy('trolley', 249, 3); b.coins(242, 248, 5); b.packet(246, 6, 'tart');
  b.ground(254, 264, 6); b.belt(255, 260, 5, 1); b.enemy('basket', 263, 6); b.coins(251, 253, 8);

  // ---------- 3. Tokyo Tower: roofs, then a climb up the shaft ----------
  b.ground(265, 275, 6); b.checkpoint(266.5, 6, true); b.decor('tank', 271, 6); b.packet(269, 9); b.enemy('pigeon', 273, 6);
  b.ledge('sign', 277, 3, 7, '焼鳥', '#ff8a4a'); b.coins(277, 279, 8); b.ground(283, 293, 9); b.decor('vent', 285, 9); b.belt(287, 292, 8, -1); b.enemy('trolley', 292, 9); b.packet(289, 12, 'fishball');
  b.ground(297, 304, 6); b.enemy('basket', 302, 6); b.coins(298, 303, 7);
  b.ground(305, 332, 1); b.checkpoint(307.5, 1); b.enemy('pigeon', 312, 1); b.enemy('basket', 317, 1); b.packet(311, 4, 'tea'); b.packet(312, 4);
  b.ledge('sign', 325, 4, 3, '居酒屋', '#ff5fa8'); b.coins(325, 328, 4); b.belt(317, 322, 6, 1); b.coins(318, 321, 8);
  b.ledge('sign', 323, 3, 9, '寿司', '#ffcc3d'); b.coins(323, 325, 10);
  b.vehicle('gondola', 312.5, 3, 7, { dy: 5.5, period: 5 }); b.coins(313, 314, 14);
  b.ledge('sign', 317, 3, 12, '寿司', '#4fd8e8'); b.ledge('sign', 323, 3, 12, '天丼', '#8fe07a'); b.ledge('sign', 329, 3, 13, '焼鳥', '#ff8a4a'); b.coins(317, 319, 13); b.coins(323, 325, 13); b.coins(329, 331, 14); b.enemy('kite', 331, 9);
  b.ground(333, 345, 15); b.checkpoint(334.5, 15); b.decor('tank', 337, 15); b.enemy('basket', 340, 15); b.packet(342, 18, 'fishball');
  b.vehicle('gondola', 346.5, 3, 15, { dx: 6.5, dy: 1.5, period: 6 }); b.coins(349, 353, 19); b.postcard(351, 20.4); b.enemy('kite', 359, 19);
  b.ground(357, 368, 12); b.belt(358, 366, 11, -1); b.enemy('trolley', 367, 12); b.coins(359, 365, 14); b.packet(363, 15);
  b.vehicle('gondola', 369.5, 3, 12, { dy: 3, period: 4.5 }); b.ledge('sign', 374, 3, 15, '寿司', '#ff5fa8'); b.coins(374, 376, 16);
  b.ground(380, 423, 14); b.checkpoint(381.5, 14); b.decor('vent', 385, 14); b.enemy('pigeon', 390, 14); b.enemy('basket', 393, 14);
  b.ledge('torii', 396, 5, 17); b.ledge('torii', 402, 5, 20); b.coins(397, 399, 18); b.coins(403, 405, 21);
  b.decor('tokyoTower', 416.4, 14);
  const top = (G - 14) * TS;
  b.d.goal = { x: 411 * TS + 6, top: top - 112, base: top, door: 420.1 * TS };

  // ---------- Underground: across the tracks on moving trains, belts overhead ----------
  b.room(430, 471, 13); b.ground(430, 437, 3); b.ground(464, 471, 3);
  b.decor('bench', 434.8, 3); b.vehicle('metro', 438.5, 7, 2, { dx: 3, period: 5 }); b.vehicle('metro', 454, 7, 2, { dx: 2.5, period: 5, phase: 0.5 });
  b.belt(442, 447, 5, 1); b.coins(442, 447, 7); b.belt(451, 456, 6, -1); b.coins(451, 456, 8); b.packet(460, 6, 'fishball'); b.postcard(449, 8.6);
  b.coins(439, 462, 1); b.enemy('trolley', 460); b.enemy('basket', 450); b.decor('escalator', 465, 3);
  b.d.warps = [
    { x: 92 * TS + 4, w: 40, y: G * TS, toX: 432 * TS, toY: (G - 3) * TS, auto: false },
    { x: 467.5 * TS, w: 24, y: (G - 3) * TS, toX: 137 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
