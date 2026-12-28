import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Layout idea: a city stacked in layers. Market awnings throw you from the street to the scaffolds, the harbour is one long hop between boats, and the Peak goes up and over. */
export function hongKong() {
  const b = new CityBuilder({ id: 'hong-kong', name: 'Hong Kong', zh: '香港', time: 330, cols: 478, mainCols: 432 });
  b.d.zones = [
    { theme: 'street', x0: 0, x1: 139, name: 'Mong Kok', zh: '旺角' },
    { theme: 'harbour', x0: 140, x1: 250, name: 'Victoria Harbour', zh: '維多利亞港' },
    { theme: 'peak', x0: 251, x1: 431, name: 'The Peak', zh: '山頂' },
    { theme: 'metro', x0: 438, x1: 475, name: 'Mong Kok Station', zh: '旺角站' },
  ];

  // ---------- 1. Mong Kok: street below, scaffolds above ----------
  b.ground(0, 44); b.decor('shop0', 1); b.decor('lamp', 7.5); b.decor('shop1', 9);
  b.packet(16, 3); b.brick(20, 24, 3); b.packet(21, 3, 'tart'); b.packet(23, 3, 'fishball'); b.enemy('pigeon', 25);
  b.bounce(29, 3); b.coins(30, 30, 4); b.coins(30, 30, 6); b.coins(30, 30, 8);
  b.ledge('bamboo', 33, 8, 7); b.coins(35, 38, 8); b.enemy('pigeon', 39, 8); b.enemy('basket', 36); b.enemy('pigeon', 42);
  b.ledge('bamboo', 44, 7, 7); b.coins(45, 48, 8); b.enemy('basket', 49, 8);
  b.ground(49, 80); b.ledge('bamboo', 54, 6, 7); b.postcard(56, 11.4); b.enemy('pigeon', 55); b.enemy('pigeon', 59);
  b.checkpoint(62); b.decor('lamp', 63.5); b.decor('metroIn', 66);
  b.brick(72, 76, 3); b.packet(74, 3, 'tea'); b.packet(73, 7); b.packet(75, 7); b.enemy('trolley', 79);
  b.liquid(81, 104, T.ROAD);
  b.vehicle('tram', 81.5, 5, 2, { dx: 5, period: 6 }); b.vehicle('minibus', 98, 4, 1, { dx: -4.5, period: 5.5 });
  b.ledge('sign', 86, 3, 5, '茶餐廳', '#37e0a0'); b.ledge('sign', 92, 3, 6, '麻雀館', '#ffcc3d'); b.ledge('sign', 98, 2, 5, '大押', '#ff4d5e');
  b.coins(86, 88, 6); b.coins(92, 94, 7); b.coins(98, 99, 6);
  // Tenement roofs with awnings in the alleys between them
  b.ground(105, 139); b.decor('metroOut', 106); b.packet(112, 3); b.enemy('pigeon', 113);
  b.ground(116, 121, 3); b.enemy('basket', 119, 3); b.coins(117, 120, 4);
  b.bounce(122, 3); b.coins(123, 123, 5); b.coins(123, 123, 7);
  b.ground(125, 131, 7); b.packet(127, 10); b.packet(128, 10, 'fishball'); b.enemy('pigeon', 130, 7);
  b.enemy('trolley', 137); b.coins(133, 136, 1);

  // ---------- 2. Victoria Harbour: one long crossing ----------
  b.ground(140, 146); b.checkpoint(141.5, 0, true); b.decor('clock', 142.5);
  b.liquid(147, 205, T.WATER);
  b.vehicle('ferry', 147.5, 6, 1, { dx: 5, period: 7 }); b.coins(151, 155, 4);
  b.ledge('buoy', 161, 2, 0); b.enemy('kite', 165, 5); b.ledge('buoy', 166, 2, 0);
  b.bounce(170, 3); b.coins(171, 171, 4); b.coins(171, 171, 6); b.coins(171, 171, 8);
  b.vehicle('junk', 175, 4, 1, { dy: 4, period: 5 }); b.coins(176, 177, 8);
  b.vehicle('sampan', 181.5, 3, 0, { mode: 'sink' }); b.coins(182, 183, 3); b.vehicle('sampan', 186.5, 3, 0, { mode: 'sink' }); b.enemy('kite', 191, 5);
  b.vehicle('ferry', 191, 6, 1, { dx: 6, period: 7.5, phase: 0.4 }); b.coins(195, 200, 4);
  b.ground(206, 216); b.checkpoint(207.5); b.decor('bollard', 215);
  b.brick(209, 213, 3); b.packet(211, 3, 'tart'); b.packet(210, 7); b.packet(212, 7); b.enemy('basket', 213); b.enemy('pigeon', 215);
  b.liquid(217, 243, T.WATER);
  b.vehicle('junk', 218, 4, 0, { dy: 3, period: 4.5 }); b.coins(219, 220, 6); b.ledge('buoy', 224, 2, 0);
  b.bounce(228, 2); b.ledge('sign', 230, 3, 7, '冰室', '#58d8f0'); b.postcard(231, 11); b.coins(230, 232, 8);
  b.vehicle('junk', 234.5, 4, 0, { dy: 2.5, period: 4, phase: 0.3 }); b.enemy('kite', 240, 6); b.vehicle('sampan', 240, 3, 0, { mode: 'sink' });
  b.ground(244, 250); b.packet(246, 3); b.packet(247, 3, 'fishball'); b.enemy('pigeon', 249);

  // ---------- 3. The Peak: up by tram, down the far side, up again ----------
  b.ground(251, 262); b.checkpoint(252.5, 0, true); b.decor('tree', 254); b.decor('lampPeak', 259); b.enemy('basket', 261);
  b.ground(263, 272, 2); b.decor('tree', 266, 2); b.packet(267, 5, 'tart'); b.packet(268, 5); b.enemy('pigeon', 271, 2);
  b.ground(273, 282, 5); b.decor('tree', 278, 5); b.enemy('basket', 280, 5); b.coins(283, 285, 7);
  b.ground(286, 297, 5); b.checkpoint(286.8, 5); b.decor('terminus', 288, 5); b.enemy('pigeon', 292, 5);
  for (let i = 0; i < 10; i++) { b.ground(298 + i * 3, 300 + i * 3, 6 + i); b.coins(301 + i * 3, 302 + i * 3, 10 + i); }
  b.vehicle('peaktram', 293, 5, 7, { mode: 'ride', dx: 33, dy: 11, period: 9 });
  b.postcard(315, 16.4); b.enemy('trolley', 312, 10); b.enemy('trolley', 324, 14); b.decor('tree', 304, 8); b.decor('tree', 316, 12);
  b.ground(328, 337, 15); b.decor('lampPeak', 331, 15); b.enemy('pigeon', 335, 15);
  // Far side: long drops between terraces, then a trampoline out of the valley
  b.ground(341, 349, 11); b.decor('tree', 345, 11); b.enemy('basket', 347, 11); b.coins(342, 346, 12);
  b.ground(353, 361, 7); b.checkpoint(354.5, 7); b.brick(355, 359, 10); b.packet(357, 10, 'tea'); b.enemy('trolley', 360, 7);
  b.ground(362, 370, 3); b.bounce(366, 3, 3); b.coins(367, 367, 7); b.coins(367, 367, 9); b.coins(367, 367, 11); b.enemy('pigeon', 364, 3);
  b.ledge('bamboo', 370, 5, 10); b.coins(371, 373, 11);
  b.ground(378, 389, 12); b.decor('tree', 379, 12); b.packet(382, 15); b.packet(383, 15, 'fishball'); b.packet(384, 15); b.enemy('basket', 386, 12); b.enemy('pigeon', 388, 12);
  b.ground(393, 431, 15); b.decor('tree', 394, 15); b.enemy('pigeon', 399, 15);
  for (let i = 0; i < 5; i++) b.crates(404 + i, i + 1, 15);
  b.crates(409, 5, 15); b.decor('peakTower', 420, 15);
  const top = (G - 15) * TS;
  b.d.goal = { x: 415 * TS + 6, top: top - 112, base: top, door: 424 * TS };

  // ---------- Underground: three floors, down through the station ----------
  b.room(438, 475, 1);
  b.slab(438, 467, 16, 2); b.slab(446, 475, 8, 2);
  b.decor('bench', 442, 16); b.brick(447, 457, 19); b.coins(447, 457, 20); b.enemy('basket', 456, 16); b.coins(460, 465, 17); b.coins(470, 471, 14); b.coins(470, 471, 11);
  b.decor('bench', 463, 8); b.packet(466, 11); b.packet(465, 11, 'fishball'); b.packet(464, 11); b.enemy('pigeon', 458, 8); b.enemy('basket', 452, 8); b.coins(449, 460, 9); b.coins(441, 442, 6); b.coins(441, 442, 4);
  b.brick(448, 450, 3); b.postcard(449, 5.4); b.enemy('trolley', 462); b.coins(453, 464, 1); b.decor('bench', 456); b.decor('escalator', 469);
  b.d.warps = [
    { x: 66 * TS + 4, w: 40, y: G * TS, toX: 440 * TS, toY: (G - 16) * TS, auto: false },
    { x: 471.5 * TS, w: 24, y: G * TS, toX: 107.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
