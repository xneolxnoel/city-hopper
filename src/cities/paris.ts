import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Layout idea: a city that goes up. Steps to Sacre-Coeur, bridges you cross on top or underneath by barge, balloons that rise under you, and lamps that take turns to shine. The hidden Line 12 really does join Abbesses, in Montmartre, to Concorde, by the Seine. */
export function paris() {
  const b = new CityBuilder({ id: 'paris', name: 'Paris', zh: 'PARIS', time: 330, cols: 502, mainCols: 450 });
  b.d.skin = { pigeon: 'beret', kite: 'gargoyle', basket: 'snail', trolley: 'moped', tart: 'croissant', tea: 'chocolat', fishball: 'macarons', ball: 'macaron', postcard: 'postcardP', packet: 'fleur', packet2: 'fleur2', lantern0: 'gaslamp0', lantern1: 'gaslamp1' };
  b.d.zones = [
    { theme: 'montmartre', x0: 0, x1: 139, name: 'Montmartre', zh: '' },
    { theme: 'seine', x0: 140, x1: 291, name: 'The Seine', zh: '' },
    { theme: 'eiffel', x0: 292, x1: 449, name: 'Eiffel Tower', zh: '' },
    { theme: 'metro12', x0: 456, x1: 497, name: 'Line 12', zh: '' },
  ];

  // ---------- 1. Montmartre: up the long steps, over the hill, down past the windmill ----------
  b.ground(0, 27); b.decor('cafe0', 1); b.decor('morris', 8.2); b.packet(13, 3); b.brick(17, 21, 3); b.packet(19, 3, 'tart'); b.packet(21, 3, 'fishball'); b.enemy('pigeon', 23);
  b.ground(28, 32, 2); b.ground(33, 38, 4); b.ground(39, 44, 7); b.ground(45, 70, 9); b.decor('lamp', 30, 2); b.decor('lamp', 36, 4); b.coins(29, 31, 3); b.coins(34, 37, 5); b.enemy('basket', 37, 4); b.coins(40, 43, 8);
  b.checkpoint(46.5, 9); b.decor('sacreCoeur', 50, 9); b.brick(52, 56, 12); b.packet(54, 12, 'tea'); b.postcard(54, 16.2); b.enemy('pigeon', 57, 9); b.enemy('basket', 62, 9); b.enemy('trolley', 69, 9); b.packet(64, 12); b.packet(65, 12);
  b.coins(71, 73, 10); b.ground(74, 82, 6); b.decor('moulin', 75, 6); b.enemy('pigeon', 80, 6);
  // The windmill's lamps take turns; the lane below is always safe
  b.ground(83, 100, 2); b.lamps(84, 87, 6, 'A'); b.lamps(89, 92, 6, 'B'); b.lamps(94, 97, 6, 'A'); b.coins(84, 87, 8); b.coins(89, 92, 8); b.coins(94, 97, 8); b.enemy('basket', 88, 2); b.enemy('pigeon', 95, 2); b.packet(91, 11, 'fishball');
  b.ground(101, 109, 5); b.enemy('trolley', 107, 5); b.packet(104, 8); b.packet(105, 8); b.ground(110, 114, 2); b.coins(111, 113, 3);
  b.ground(115, 139); b.checkpoint(116.5); b.decor('metroIn', 119); b.decor('cafe1', 125); b.brick(132, 136, 3); b.packet(134, 3); b.packet(133, 7); b.packet(135, 7); b.enemy('basket', 131); b.enemy('pigeon', 137);

  // ---------- 2. The Seine: over the bridges or under them ----------
  b.ground(140, 152); b.checkpoint(141.5, 0, true); b.decor('metroOut', 143); b.decor('books', 147); b.enemy('pigeon', 150);
  b.ground(153, 155, 2); b.liquid(156, 184, T.WATER); b.slab(156, 161, 3, 2); b.slab(162, 172, 5, 2); b.slab(177, 184, 3, 2); b.vehicle('peniche', 172.6, 5, 1, { dy: 1.5, period: 4.5 });
  b.coins(157, 160, 4); b.packet(165, 8); b.packet(166, 8, 'tart'); b.packet(167, 8); b.enemy('basket', 169, 5); b.enemy('kite', 178, 8); b.coins(173, 176, 6); b.enemy('pigeon', 182, 3);
  b.ground(185, 204); b.checkpoint(186.5); b.decor('chestnut', 189); b.enemy('trolley', 199); b.packet(195, 3, 'fishball'); b.packet(196, 3);
  // Notre-Dame: onto the roof, then the galleries between the towers
  b.ground(205, 209, 3); b.ground(210, 226, 6); b.decor('notreDame', 211.6, 6); b.enemy('pigeon', 208, 3); b.enemy('basket', 222, 6);
  b.ledge('gallery', 212, 5, 9); b.ledge('gallery', 220, 5, 9); b.ledge('gallery', 215, 7, 12); b.coins(213, 215, 10); b.coins(221, 223, 10); b.coins(216, 220, 13); b.postcard(218, 16.2); b.enemy('kite', 230, 12);
  b.ground(227, 231, 3); b.checkpoint(228.5, 3);
  // Balloon between the bridges, or barges below them
  b.liquid(232, 265, T.WATER); b.slab(235, 243, 5, 2); b.coins(232, 234, 6); b.brick(238, 240, 8);
  b.vehicle('balloon', 244.2, 4, 5, { mode: 'float', dy: 7 }); b.coins(245, 247, 13); b.slab(250, 257, 7, 2); b.brick(252, 256, 10); b.packet(254, 10, 'tea'); b.enemy('basket', 256, 7); b.enemy('kite', 260, 10);
  b.vehicle('peniche', 232.6, 6, 1, { dx: 7, period: 7 }); b.vehicle('peniche', 249, 6, 1, { dx: 10, period: 8, phase: 0.4 }); b.coins(240, 246, 3); b.coins(252, 258, 3); b.vehicle('balloon', 260, 3, 4, { mode: 'float', dy: 4 }); b.coins(260, 262, 10);
  b.ground(266, 291); b.checkpoint(267.5); b.decor('pyramid', 270); b.brick(280, 284, 3); b.packet(282, 3, 'fishball'); b.packet(281, 7); b.packet(283, 7); b.enemy('basket', 283); b.enemy('pigeon', 287); b.enemy('trolley', 289);

  // ---------- 3. Eiffel Tower: balloons over the gardens, then up the iron ----------
  b.ground(292, 347); b.checkpoint(293.5, 0, true); b.decor('chestnut', 296); b.packet(303, 3, 'tart'); b.packet(304, 3); b.ground(308, 312, 2); b.enemy('pigeon', 306); b.enemy('basket', 311, 2);
  b.vehicle('balloon', 314, 3, 2, { mode: 'float', dy: 7 }); b.coins(314, 316, 7); b.coins(314, 316, 10); b.ledge('iron', 319, 5, 7); b.coins(319, 323, 8); b.lamps(326, 328, 7, 'A'); b.lamps(330, 332, 7, 'B'); b.coins(326, 328, 9); b.coins(330, 332, 9); b.ledge('iron', 334, 4, 7); b.packet(336, 11, 'fishball');
  b.decor('chestnut', 318); b.enemy('trolley', 326); b.enemy('pigeon', 322); b.enemy('basket', 333); b.enemy('kite', 330, 11); b.decor('chestnut', 329);
  b.ledge('iron', 339, 3, 2); b.ledge('iron', 342, 4, 5); b.vehicle('balloon', 346, 2, 1, { mode: 'float', dy: 9 }); b.coins(346, 347, 12);
  b.ground(348, 360, 9); b.checkpoint(349.5, 9); b.packet(353, 12); b.packet(354, 12, 'tea'); b.enemy('basket', 356, 9); b.enemy('pigeon', 359, 9);
  b.ground(361, 378, 4); b.lamps(362, 365, 8, 'B'); b.lamps(367, 370, 9, 'A'); b.lamps(372, 375, 8, 'B'); b.coins(362, 365, 10); b.coins(367, 370, 11); b.coins(372, 375, 10); b.postcard(368.6, 13.2); b.enemy('pigeon', 366, 4); b.enemy('basket', 373, 4);
  b.ground(379, 388, 7); b.checkpoint(380.5, 7); b.enemy('trolley', 387, 7); b.packet(384, 10, 'fishball'); b.ground(389, 397, 4); b.coins(390, 393, 5); b.enemy('basket', 395, 4);
  // First floor and second floor: a balloon by each wall, iron steps beside it
  b.ground(398, 407, 4); b.ledge('iron', 398, 3, 6); b.ledge('iron', 401, 4, 9); b.vehicle('balloon', 405.6, 2, 5, { mode: 'float', dy: 7 }); b.coins(405, 406, 9); b.coins(405, 406, 11); b.coins(398, 400, 7); b.coins(401, 403, 10);
  b.ground(408, 419, 11); b.checkpoint(409.5, 11); b.enemy('pigeon', 412, 11); b.ledge('iron', 412, 4, 13); b.vehicle('balloon', 416.9, 3, 12, { mode: 'float', dy: 4 }); b.coins(412, 414, 14); b.enemy('kite', 422, 18);
  b.ground(420, 449, 15); b.checkpoint(421.5, 15); b.packet(424, 18); b.packet(425, 18, 'fishball'); b.packet(426, 18); b.enemy('basket', 427, 15); b.lamps(427, 429, 18, 'A'); b.coins(427, 429, 20);
  b.decor('eiffelTower', 436, 15);
  const top = (G - 15) * TS;
  b.d.goal = { x: 432 * TS + 6, top: top - 112, base: top, door: 439.7 * TS };

  // ---------- Underground: down the spiral shaft at Abbesses, along the platform, up to Concorde ----------
  b.room(456, 497, 23);
  b.open(457, 469, 0, 20); b.open(470, 497, 0, 5); b.open(485, 497, 0, 13);
  b.decor('spiral', 462.4); b.slab(457, 461, 18); b.slab(465, 469, 15); b.slab(457, 461, 12); b.slab(465, 469, 9); b.slab(457, 461, 6); b.postcard(467.5, 11.4); b.coins(463, 464, 16); b.coins(463, 464, 13); b.coins(463, 464, 10); b.coins(463, 464, 7); b.coins(463, 464, 4);
  b.decor('abbesses', 457.5, 14.4); b.enemy('basket', 459, 12); b.enemy('pigeon', 459, 6); b.packet(466, 3, 'fishball'); b.packet(467, 3);
  b.vehicle('metro12', 471, 7, 2, { mode: 'loop', dx: 5.5, period: 6 }); b.coins(472, 483, 4); b.coins(472, 483, 1); b.decor('bench', 473); b.enemy('basket', 482);
  b.slab(487, 488, 3); b.slab(490, 491, 6); b.ground(492, 497, 8); b.vehicle('lift', 485.4, 2, 1, { mode: 'float', dy: 8 }); b.coins(487, 488, 4); b.coins(490, 491, 7); b.decor('concorde', 485.5, 10.6); b.decor('sortie', 493.5, 8);
  b.d.warps = [
    { x: 119 * TS + 4, w: 40, y: G * TS, toX: 458.5 * TS, toY: (G - 18) * TS, auto: false },
    { x: 494.6 * TS, w: 24, y: (G - 8) * TS, toX: 144.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
