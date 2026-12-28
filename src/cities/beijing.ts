import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Layout idea: a city of roofs and walls. Rooftop walks in the hutongs, a palace of stacked terraces, dancing dragons to cross on, and a Great Wall whose old stones give way. The hidden Line 2 really does join Gulou Dajie to Qianmen, by the palace. */
export function beijing() {
  const b = new CityBuilder({ id: 'beijing', name: 'Beijing', zh: '北京', time: 330, cols: 502, mainCols: 450 });
  b.d.skin = { pigeon: 'palacecat', kite: 'swallow', basket: 'stonelion', trolley: 'rickshaw', tart: 'baozi', tea: 'yoghurt', fishball: 'tanghulu', ball: 'haw', postcard: 'postcardB', packet: 'jing', packet2: 'jing2', lantern0: 'palace0', lantern1: 'palace1' };
  b.d.zones = [
    { theme: 'hutong', x0: 0, x1: 134, name: 'Hutongs', zh: '胡同' },
    { theme: 'palace', x0: 135, x1: 285, name: 'Forbidden City', zh: '故宫' },
    { theme: 'greatwall', x0: 286, x1: 449, name: 'Great Wall', zh: '长城' },
    { theme: 'bjsubway', x0: 456, x1: 497, name: 'Line 2', zh: '地铁' },
  ];

  // ---------- 1. Hutongs: lanes below, a walk along the roofs above, the lake, a dragon ----------
  b.ground(0, 60); b.decor('gate0', 1); b.decor('locust', 7); b.packet(13, 3); b.packet(16, 3, 'tart'); b.packet(17, 3); b.enemy('pigeon', 20);
  b.ledge('eave', 23, 7, 3); b.ledge('eave', 31, 8, 6); b.ledge('eave', 42, 8, 6); b.ledge('eave', 52, 6, 4); b.coins(24, 28, 4); b.coins(32, 37, 7); b.coins(39, 41, 9); b.coins(43, 48, 7); b.coins(53, 56, 5);
  b.enemy('pigeon', 36, 7); b.enemy('basket', 47, 7); b.enemy('basket', 30); b.enemy('trolley', 44); b.enemy('pigeon', 50); b.decor('gate1', 34); b.packet(45, 3, 'fishball'); b.packet(46, 3); b.packet(34, 10); b.postcard(48, 10.4); b.decor('drumTower', 53.5);
  b.liquid(61, 86, T.WATER); b.vehicle('lotus', 62.5, 3, 0, { mode: 'sink' }); b.vehicle('lotus', 67.5, 3, 0, { mode: 'sink' }); b.coins(63, 64, 3); b.coins(68, 69, 3); b.vehicle('lakeboat', 72, 6, 2, { dx: 4, period: 6.5 }); b.coins(74, 79, 5); b.vehicle('lotus', 83, 3, 0, { mode: 'sink' }); b.enemy('kite', 84, 6);
  b.ground(87, 108); b.checkpoint(88.5); b.decor('subIn', 91); b.brick(97, 101, 3); b.packet(99, 3, 'tea'); b.packet(97, 7); b.packet(101, 7); b.enemy('basket', 100); b.enemy('pigeon', 104); b.decor('locust', 104);
  b.liquid(109, 125, T.ROAD); b.dragon(110, 5, 1, 2.6, 4.5); b.coins(111, 123, 7); b.enemy('kite', 124, 9);
  b.ground(126, 134); b.packet(129, 3); b.packet(130, 3, 'fishball'); b.enemy('trolley', 133);

  // ---------- 2. Forbidden City: along the red wall, golden eaves, three marble terraces up and down ----------
  b.ground(135, 149); b.checkpoint(136.5, 0, true); b.decor('subOut', 138); b.decor('cypress', 143); b.enemy('pigeon', 147);
  b.ground(150, 154, 3); b.ground(155, 169, 6); b.brick(158, 162, 9); b.packet(160, 9, 'tart'); b.enemy('basket', 164, 6); b.enemy('pigeon', 167, 6); b.coins(151, 153, 4);
  b.liquid(170, 197, T.WATER); b.ledge('goldeave', 171, 6, 8); b.ledge('goldeave', 179, 6, 5); b.ledge('goldeave', 180, 4, 9); b.ledge('goldeave', 187, 7, 3); b.coins(172, 175, 9); b.coins(180, 183, 6); b.coins(180, 183, 10); b.postcard(181.5, 13.4); b.coins(188, 192, 4); b.enemy('pigeon', 192, 4); b.enemy('kite', 188, 9);
  b.vehicle('lakeboat', 172, 6, 1, { dx: 6, period: 8 });
  b.ground(198, 203); b.checkpoint(199.5); b.ground(204, 208, 2); b.ground(209, 213, 4); b.ground(214, 232, 6); b.ground(233, 237, 4); b.ground(238, 242, 2); b.ground(243, 250);
  b.decor('hall', 215.2, 6); b.ledge('goldeave', 215, 17, 9); b.ledge('goldeave', 218, 11, 12); b.coins(216, 230, 10); b.coins(219, 227, 13); b.packet(222, 16, 'tea'); b.packet(223, 16); b.packet(224, 16);
  b.enemy('basket', 222, 6); b.enemy('pigeon', 228, 6); b.enemy('basket', 228, 10); b.coins(205, 207, 3); b.coins(210, 212, 5); b.coins(234, 236, 5); b.coins(239, 241, 3); b.enemy('trolley', 248); b.checkpoint(244.5); b.decor('cypress', 246);
  b.liquid(251, 274, T.WATER); b.dragon(252, 4, 1, 3, 4); b.ledge('goldeave', 265, 3, 4); b.coins(253, 262, 7); b.vehicle('lotus', 270, 3, 0, { mode: 'sink' }); b.coins(265, 267, 5); b.enemy('kite', 268, 8);
  b.ground(275, 285); b.packet(278, 3); b.packet(279, 3, 'fishball'); b.packet(280, 3); b.enemy('pigeon', 283); b.enemy('basket', 281);

  // ---------- 3. Great Wall: over the ridges, across stones that fall ----------
  b.ground(286, 293); b.checkpoint(287.5, 0, true); b.decor('pine', 289); b.ground(294, 299, 3); b.ground(300, 307, 6); b.decor('beacon', 301, 6); b.enemy('pigeon', 298, 3); b.enemy('basket', 305, 6); b.coins(295, 297, 4);
  // First crossing: if you fall, the valley floor has a trampoline back up
  b.ground(308, 320, 1); b.crumble(308, 312, 5); b.slab(313, 314, 6); b.crumble(315, 318, 5); b.coins(308, 312, 7); b.coins(315, 318, 7); b.enemy('pigeon', 311, 1); b.bounce(319, 2, 1); b.coins(319, 319, 5);
  b.ground(321, 330, 6); b.checkpoint(322.5, 6); b.packet(325, 9, 'tart'); b.enemy('trolley', 329, 6); b.ground(331, 336, 9); b.enemy('basket', 334, 9); b.ground(337, 345, 12); b.decor('beacon', 337.6, 12); b.packet(343, 15, 'fishball'); b.checkpoint(342.5, 12);
  b.vehicle('cablecar', 346.5, 4, 12, { mode: 'ride', dx: 17, dy: 3, period: 7 }); b.coins(351, 354, 16); b.coins(360, 363, 17); b.enemy('kite', 361, 19); b.postcard(357, 17);
  b.ground(369, 377, 15); b.checkpoint(370.5, 15); b.decor('pine', 372, 15); b.enemy('basket', 375, 15);
  // Down the broken steps
  b.ground(378, 398, 5); b.crumble(379, 382, 12); b.crumble(385, 388, 9); b.crumble(391, 394, 7); b.coins(379, 382, 14); b.coins(385, 388, 11); b.coins(391, 394, 9); b.enemy('pigeon', 384, 5); b.enemy('basket', 390, 5); b.decor('pine', 380, 5); b.checkpoint(396.5, 5);
  // Up the far side: hop the stones, or let the trampoline by the wall throw you over
  b.ground(399, 409, 5); b.crumble(400, 402, 7); b.crumble(404, 406, 10); b.coins(400, 402, 9); b.coins(404, 406, 12); b.bounce(408, 2, 5); b.coins(408, 409, 9); b.coins(408, 409, 11);
  b.ground(410, 449, 13); b.checkpoint(411.5, 13); b.packet(414, 16); b.packet(415, 16, 'fishball'); b.packet(416, 16); b.enemy('basket', 418, 13); b.enemy('pigeon', 421, 13);
  b.crumble(421, 423, 15); b.crumble(424, 426, 18); b.coins(421, 423, 17); b.coins(424, 426, 20); b.crates(427, 2, 13); b.crates(428, 4, 13);
  b.decor('watchtower', 435.2, 13);
  const top = (G - 13) * TS;
  b.d.goal = { x: 432 * TS + 6, top: top - 112, base: top, door: 438.6 * TS };

  // ---------- Underground: Line 2, up four levels from the tracks to the street ----------
  b.room(456, 497, 1);
  b.decor('gulou', 459, 3); b.decor('bench', 463); b.vehicle('bjtrain', 468, 7, 2, { mode: 'ride', dx: 14, period: 5 }); b.coins(470, 486, 1); b.coins(470, 486, 4); b.enemy('basket', 480);
  b.ground(491, 497, 3); b.slab(469, 487, 6); b.belt(472, 484, 5, -1); b.coins(473, 483, 7); b.enemy('pigeon', 470, 6); b.packet(478, 9, 'fishball'); b.packet(479, 9); b.packet(477, 9);
  b.slab(456, 465, 9); b.postcard(457.5, 11.4); b.enemy('trolley', 463, 9); b.coins(459, 463, 10);
  b.slab(469, 497, 12); b.belt(472, 484, 11, 1); b.coins(473, 483, 13); b.enemy('basket', 487, 12); b.decor('qianmen', 484, 15.4); b.decor('exit', 491, 12);
  b.d.warps = [
    { x: 91 * TS + 4, w: 40, y: G * TS, toX: 458 * TS, toY: G * TS, auto: false },
    { x: 493.8 * TS, w: 24, y: (G - 12) * TS, toX: 139.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
