import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Asakusa -> Sumida River -> Shibuya -> rooftops below Tokyo Tower. The hidden Ginza Line really does join Asakusa to Shibuya. */
export function tokyo() {
  const b = new CityBuilder({ id: 'tokyo', name: 'Tokyo', zh: '東京', time: 260, cols: 390, mainCols: 334 });
  b.d.skin = { pigeon: 'tanuki', kite: 'crow', basket: 'daruma', trolley: 'robot', tart: 'onigiri', tea: 'matcha', fishball: 'dango', ball: 'dangoball', postcard: 'postcardT', packet: 'fuku', packet2: 'fuku2' };
  b.d.zones = [
    { theme: 'asakusa', x0: 0, x1: 118, name: 'Asakusa', zh: '浅草' },
    { theme: 'shibuya', x0: 119, x1: 213, name: 'Shibuya', zh: '渋谷' },
    { theme: 'tower', x0: 214, x1: 333, name: 'Tokyo Tower', zh: '東京タワー' },
    { theme: 'subway', x0: 339, x1: 387, name: 'Ginza Line', zh: '銀座線' },
  ];

  // ---------- 1. Asakusa ----------
  b.ground(0, 32);
  b.decor('stall0', 1); b.decor('stall1', 7.5); b.decor('sakura', 26.5);
  b.packet(14, 3);
  b.ledge('torii', 18, 5, 3); b.coins(19, 21, 4); b.packet(20, 7, 'tart'); b.packet(26, 3, 'fishball');
  b.enemy('pigeon', 23); b.enemy('pigeon', 28); b.crates(30, 1); b.crates(31, 2);

  b.ground(36, 56); b.decor('stoneLamp', 36.5); b.decor('sakura', 52);
  b.ledge('torii', 38, 4, 2); b.ledge('torii', 43, 4, 5); b.ledge('torii', 48, 5, 8);
  b.coins(39, 40, 3); b.coins(44, 45, 6); b.coins(48, 50, 9); b.postcard(52, 9);
  b.enemy('basket', 46); b.enemy('pigeon', 51); b.crates(56, 1);

  b.ledge('sign', 58, 2, 2, '団子', '#ff8fb0');
  b.ground(61, 78); b.checkpoint(62); b.decor('subIn', 71); b.decor('stoneLamp', 69);
  b.brick(63, 67, 3); b.packet(65, 3, 'tea'); b.packet(64, 7); b.packet(66, 7);
  b.enemy('pigeon', 68); b.enemy('trolley', 77);

  // Sumida River: roofed pleasure boats, small boats that sink under you, crows
  b.liquid(79, 104, T.WATER);
  b.vehicle('yakata', 79.5, 6, 2, { dx: 4, period: 6.5 }); b.coins(82, 85, 5);
  b.vehicle('sampan', 91, 3, 0, { mode: 'sink' }); b.coins(91, 93, 3); b.enemy('kite', 95, 5);
  b.vehicle('yakata', 95.5, 6, 2, { dx: 3.5, period: 6, phase: 0.5 }); b.coins(98, 101, 5);
  b.ground(105, 118); b.decor('sakura', 105.5);
  b.packet(108, 3); b.packet(109, 3, 'fishball'); b.packet(110, 3); b.enemy('basket', 111); b.enemy('pigeon', 113);
  b.crates(115, 1); b.crates(116, 2); b.crates(117, 3); b.crates(118, 3);

  // ---------- 2. Shibuya ----------
  b.ground(119, 136); b.checkpoint(120.5, 0, true); b.decor('dog', 123); b.decor('subOut', 126);
  b.brick(131, 134, 3); b.packet(132, 3); b.packet(133, 7, 'tart'); b.enemy('pigeon', 134); b.enemy('basket', 136);
  // The crossing: ride the traffic or hop between the signs
  b.liquid(137, 160, T.ROAD);
  b.vehicle('bus', 137.5, 5, 2, { dx: 4, period: 6 }); b.vehicle('taxi', 147.5, 4, 0, { dx: 2.5, period: 4.5 });
  b.vehicle('bus', 155.5, 5, 2, { dx: -1.2, period: 4.5, phase: 0.3 });
  b.ledge('sign', 141, 4, 5, 'カラオケ', '#ff5fa8'); b.ledge('sign', 147, 4, 6, 'ラーメン', '#ffcc3d'); b.ledge('sign', 153, 3, 5, '居酒屋', '#4fd8e8');
  b.coins(141, 144, 6); b.coins(147, 150, 7); b.coins(153, 155, 6); b.enemy('kite', 158, 7);
  b.ground(161, 174); b.checkpoint(162.5); b.decor('shop0', 169);
  b.brick(164, 167, 3); b.packet(165, 3, 'fishball'); b.packet(166, 3); b.enemy('trolley', 171); b.enemy('pigeon', 168);
  // City train: it leaves when you board, then you jump for coins on the roof
  b.liquid(175, 200, T.ROAD);
  b.vehicle('train', 175.5, 7, 2, { mode: 'ride', dx: 18, period: 7 });
  b.coins(180, 182, 4); b.coins(185, 187, 6); b.coins(190, 192, 4); b.enemy('kite', 197, 4);
  b.postcard(188, 8); b.ledge('sign', 185, 3, 5, '喫茶店', '#8fe07a');
  b.ground(201, 213); b.checkpoint(202.5); b.decor('shop1', 205.5);
  b.enemy('basket', 208); b.enemy('pigeon', 211); b.packet(204, 3); b.crates(212, 2); b.crates(213, 3);

  // ---------- 3. Rooftops below Tokyo Tower ----------
  b.ground(214, 226); b.checkpoint(215.5, 0, true); b.decor('vent', 219);
  b.packet(218, 3, 'tart'); b.packet(219, 3); b.enemy('pigeon', 222); b.crates(225, 1); b.crates(226, 2);
  b.ground(229, 238, 3); b.decor('tank', 234.5, 3); b.enemy('basket', 236, 3); b.packet(231, 6);
  b.ground(241, 248, 6); b.decor('vent', 245, 6); b.enemy('pigeon', 246, 6); b.coins(242, 246, 7);
  b.vehicle('gondola', 249.5, 3, 6, { dy: 4.5, period: 5 }); b.coins(250, 251, 13);
  b.ground(253, 266, 10); b.checkpoint(254.5, 10); b.decor('tank', 263, 10);
  b.brick(257, 261, 13); b.packet(259, 13, 'fishball'); b.enemy('trolley', 264, 10); b.enemy('pigeon', 260, 10);
  b.ledge('sign', 268, 3, 11, '焼鳥', '#ff8a4a'); b.ledge('sign', 273, 3, 12, '寿司', '#4fd8e8'); b.coins(268, 270, 12); b.coins(273, 275, 13); b.enemy('kite', 277, 15);
  b.ground(278, 287, 13); b.decor('vent', 280, 13); b.enemy('basket', 285, 13); b.packet(282, 16, 'tea');
  b.vehicle('gondola', 288.5, 3, 13, { dx: 5.5, dy: 1, period: 6 }); b.coins(291, 294, 16); b.postcard(293, 17.4); b.enemy('kite', 298, 18);
  b.ground(298, 307, 14); b.decor('tank', 299, 14); b.enemy('pigeon', 305, 14); b.packet(303, 17, 'fishball');
  b.ground(310, 333, 14); for (let i = 0; i < 5; i++) b.crates(311 + i, i + 1, 14); b.crates(316, 5, 14);
  b.decor('tokyoTower', 326.5, 14);
  const top = (G - 14) * TS;
  b.d.goal = { x: 321 * TS + 6, top: top - 112, base: top, door: 330.2 * TS };

  // ---------- Bonus: Ginza Line, Asakusa to Shibuya ----------
  for (let x = 338; x < 390; x++) { b.set(x, 12, T.GROUND); b.set(x, 13, T.GROUND); }
  b.ground(338, 389);
  for (let y = 12; y < 26; y++) for (const x of [338, 339, 386, 387, 388, 389]) b.set(x, y, T.GROUND);
  b.decor('bench', 343.5); b.decor('bench', 375); b.decor('escalator', 380);
  b.vehicle('metro', 347, 7, 2, { mode: 'ride', dx: 20, period: 7 });
  for (let i = 0; i < 5; i++) { const h = i % 2 ? 5 : 3; b.coins(353 + i * 4, 355 + i * 4, h); if (i !== 3) b.coins(353 + i * 4, 355 + i * 4, h + 1); }
  b.packet(349, 5, 'fishball'); b.postcard(366, 6.4); b.coins(376, 378, 1);
  b.d.warps = [
    { x: 71 * TS + 4, w: 40, y: G * TS, toX: 342 * TS, toY: G * TS, auto: false },
    { x: 381.5 * TS, w: 24, y: G * TS, toX: 127.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
