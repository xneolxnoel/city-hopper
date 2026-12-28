import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

export function hongKong() {
  const b = new CityBuilder({ id: 'hong-kong', name: 'Hong Kong', zh: '香港', time: 260, cols: 388, mainCols: 340 });
  b.d.zones = [
    { theme: 'street', x0: 0, x1: 113, name: 'Mong Kok', zh: '旺角' },
    { theme: 'harbour', x0: 113, x1: 206, name: 'Victoria Harbour', zh: '維多利亞港' },
    { theme: 'peak', x0: 206, x1: 340, name: 'The Peak', zh: '山頂' },
    { theme: 'metro', x0: 345, x1: 385, name: 'Underground', zh: '地鐵' },
  ];

  // ---------- 1. Mong Kok ----------
  b.ground(0, 34);
  b.decor('shop0', 1); b.decor('shop1', 9); b.decor('lamp', 7.5); b.decor('shop2', 18); b.decor('shop3', 27); b.decor('lamp', 26);
  b.packet(16, 3);
  b.brick(20, 24, 3); b.packet(21, 3, 'tart'); b.packet(23, 3); b.packet(22, 7);
  b.enemy('pigeon', 23); b.crates(29, 2); b.enemy('pigeon', 32); b.enemy('pigeon', 33.5);

  b.ground(38, 58);
  b.decor('shop1', 38); b.decor('shop0', 50);
  b.ledge('bamboo', 40, 6, 3); b.ledge('bamboo', 44, 7, 7); b.coins(41, 44, 4); b.coins(46, 48, 8); b.postcard(50, 8);
  b.enemy('basket', 47); b.enemy('pigeon', 51); b.crates(55, 1); b.crates(56, 2);

  b.ledge('sign', 60, 2, 2, '大押', '#ff4d5e');
  b.ground(63, 78);
  b.decor('shop2', 63); b.decor('metroIn', 72); b.decor('lamp', 70.5);
  b.brick(65, 69, 3); b.packet(67, 3, 'tea'); b.packet(66, 7); b.packet(68, 7);
  b.enemy('pigeon', 69); b.enemy('trolley', 78);

  b.liquid(79, 95, T.ROAD);
  b.vehicle('tram', 79.5, 5, 2, { dx: 4.5, period: 6 }); b.vehicle('minibus', 91, 4, 1, { dx: -3, period: 5 });
  b.ledge('sign', 83, 3, 5, '茶餐廳', '#37e0a0'); b.ledge('sign', 88, 3, 5, '麻雀館', '#ffcc3d');
  b.coins(83, 85, 6); b.coins(88, 90, 6);

  b.ground(96, 112);
  b.decor('metroOut', 97); b.decor('shop3', 102);
  b.brick(101, 105, 3); b.packet(103, 3, 'fishball'); b.enemy('basket', 104); b.enemy('pigeon', 107);
  b.crates(108, 1); b.crates(109, 2); b.crates(110, 3); b.crates(111, 4); b.crates(112, 4);

  // ---------- 2. Victoria Harbour ----------
  b.ground(113, 121); b.checkpoint(115.5); b.decor('clock', 117.5);
  b.liquid(122, 155, T.WATER);
  b.vehicle('ferry', 122.5, 6, 1, { dx: 4.5, period: 7 }); b.coins(125, 128, 4);
  b.vehicle('junk', 135, 4, 0, { dy: 2, period: 4 }); b.coins(136, 137, 5);
  b.ledge('buoy', 141, 2, 0); b.enemy('kite', 143, 5);
  b.vehicle('ferry', 145, 6, 1, { dx: 4, period: 7, phase: 0.4 }); b.coins(148, 151, 4); b.enemy('kite', 156, 4);
  b.ground(156, 166); b.decor('bollard', 157); b.decor('bollard', 165);
  b.brick(159, 163, 3); b.packet(161, 3, 'tart'); b.packet(160, 7); b.packet(162, 7); b.enemy('basket', 163); b.enemy('pigeon', 165);
  b.liquid(167, 189, T.WATER);
  b.vehicle('sampan', 168.5, 3, 0, { mode: 'sink' }); b.vehicle('sampan', 173.5, 3, 0, { mode: 'sink' });
  b.coins(171, 172, 3); b.coins(176, 177, 3);
  b.vehicle('junk', 178.5, 4, 0, { dy: 2.5, period: 4, phase: 0.3 }); b.enemy('kite', 183, 5);
  b.vehicle('sampan', 184.5, 3, 0, { mode: 'sink' });
  b.ground(190, 206); b.decor('bollard', 191);
  b.packet(194, 3); b.packet(195, 3, 'fishball'); b.packet(196, 3); b.enemy('trolley', 204); b.enemy('pigeon', 200); b.crates(198, 2);

  // ---------- 3. The Peak ----------
  b.ground(207, 221); b.checkpoint(208.5); b.decor('tree', 210); b.decor('tree', 217); b.decor('lampPeak', 214);
  b.ground(222, 229, 2); b.ground(230, 238, 4); b.decor('tree', 224, 2); b.decor('tree', 235, 4);
  b.brick(214, 217, 3); b.packet(216, 3, 'tart'); b.enemy('basket', 220); b.enemy('pigeon', 228, 2); b.enemy('basket', 236, 4); b.packet(233, 7);
  b.coins(240, 241, 6);
  b.ground(243, 256, 4); b.decor('terminus', 245, 4); b.enemy('pigeon', 248, 4);
  // Hillside: walk it, or ride the tram above it.
  for (let i = 0; i < 11; i++) b.ground(257 + i * 3, 259 + i * 3, 5 + i);
  b.vehicle('peaktram', 252, 5, 6, { mode: 'ride', dx: 33, dy: 11, period: 9 });
  for (let i = 0; i < 9; i++) b.coins(260 + i * 3, 261 + i * 3, 9 + i);
  b.postcard(276, 15.4);
  b.enemy('trolley', 272, 10); b.enemy('trolley', 285, 14); b.decor('tree', 263, 7); b.decor('tree', 275, 11);
  b.ground(290, 299, 15); b.decor('lampPeak', 293, 15); b.enemy('pigeon', 298, 15);
  b.ground(303, 339, 15); b.decor('tree', 304, 15);
  b.packet(306, 18, 'fishball'); b.packet(307, 18); b.enemy('basket', 309, 15); b.enemy('pigeon', 312, 15);
  for (let i = 0; i < 5; i++) b.crates(314 + i, i + 1, 15);
  b.crates(319, 5, 15);
  b.decor('peakTower', 330, 15);
  const top = (G - 15) * TS;
  b.d.goal = { x: 325 * TS + 6, top: top - 112, base: top, door: 334 * TS };

  // ---------- Bonus: underground station ----------
  for (let x = 344; x < 388; x++) { b.set(x, 12, T.GROUND); b.set(x, 13, T.GROUND); }
  b.ground(344, 387);
  for (let y = 12; y < 26; y++) for (const x of [344, 345, 384, 385, 386, 387]) b.set(x, y, T.GROUND);
  b.decor('escalator', 378); b.decor('bench', 352); b.decor('bench', 370);
  b.brick(354, 366, 3); b.coins(354, 366, 4); b.coins(355, 365, 5); b.coins(356, 364, 6); b.packet(360, 3, 'fishball');
  b.coins(350, 351, 1); b.coins(369, 374, 1); b.enemy('basket', 366); b.postcard(360, 7.5);
  b.d.warps = [
    { x: 72 * TS + 4, w: 40, y: G * TS, toX: 348 * TS, toY: G * TS, auto: false },
    { x: 379.5 * TS, w: 24, y: G * TS, toX: 98.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
