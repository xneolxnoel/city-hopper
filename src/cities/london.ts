import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Layout idea: a city that turns, always with a plainer second way across. A market carousel, the London Eye and a lift wheel carry you round in circles, and Tower Bridge opens and shuts. The hidden Circle line really does join Notting Hill Gate to Westminster. */
export function london() {
  const b = new CityBuilder({ id: 'london', name: 'London', zh: 'LONDON', time: 330, cols: 502, mainCols: 450 });
  b.d.skin = { pigeon: 'fox', kite: 'raven', basket: 'guard', trolley: 'teacart', tart: 'scone', tea: 'cuppa', fishball: 'chips', ball: 'chip', postcard: 'postcardL', packet: 'crown', packet2: 'crown2', lantern0: 'phone0', lantern1: 'phone1' };
  b.d.zones = [
    { theme: 'notting', x0: 0, x1: 137, name: 'Notting Hill', zh: '' },
    { theme: 'westminster', x0: 138, x1: 283, name: 'Westminster', zh: '' },
    { theme: 'thames', x0: 284, x1: 449, name: 'Tower Bridge', zh: '' },
    { theme: 'tube', x0: 456, x1: 499, name: 'Circle line', zh: '' },
  ];

  // ---------- 1. Notting Hill: market awnings, over the hill, buses, then the carousel ----------
  b.ground(0, 38); b.decor('terrace0', 1); b.decor('postbox', 7.2); b.decor('plane', 8.4);
  b.packet(13, 3); b.brick(17, 21, 3); b.packet(19, 3, 'tart'); b.packet(21, 3, 'fishball'); b.enemy('pigeon', 24);
  b.ledge('awning', 26, 5, 3); b.ledge('awning', 32, 5, 6); b.coins(27, 29, 4); b.coins(33, 35, 7); b.enemy('basket', 35); b.enemy('pigeon', 31); b.postcard(36, 10.4);
  b.ground(39, 46, 2); b.ground(47, 58, 4); b.decor('terrace1', 48, 4); b.checkpoint(40.5, 2); b.enemy('pigeon', 45, 2); b.enemy('trolley', 57, 4); b.packet(54, 7); b.packet(55, 7); b.ground(59, 66, 1); b.enemy('basket', 64, 1); b.coins(60, 63, 3);
  b.liquid(67, 86, T.ROAD); b.vehicle('blackcab', 67.5, 4, 0, { dx: 1.5, period: 4.5 }); b.vehicle('ddbus', 75, 6, 3, { dx: 3, period: 6 }); b.coins(76, 81, 5); b.enemy('kite', 86, 6);
  b.ground(87, 109); b.checkpoint(88.5); b.decor('tubeIn', 91); b.brick(97, 101, 3); b.packet(99, 3, 'tea'); b.packet(98, 7); b.packet(100, 7); b.enemy('basket', 100); b.enemy('pigeon', 104); b.decor('plane', 103);
  b.liquid(110, 125, T.ROAD); b.wheel('horse', 118, 5, 4, 5, 3, 11); b.vehicle('blackcab', 110.5, 4, 0, { dx: 11, period: 8 }); b.coins(117, 118, 11); b.coins(114, 115, 9); b.coins(120, 121, 9);
  b.ground(126, 137); b.decor('stall0', 128); b.ledge('awning', 131, 5, 3); b.coins(132, 134, 4); b.packet(133, 7, 'fishball'); b.enemy('trolley', 136);

  // ---------- 2. Westminster: past Big Ben, round the London Eye, over the Parliament roofs ----------
  b.ground(138, 163); b.checkpoint(139.5, 0, true); b.decor('tubeOut', 141); b.decor('bigBen', 146); b.brick(154, 158, 3); b.packet(156, 3, 'tart'); b.packet(155, 7); b.packet(157, 7); b.enemy('basket', 157); b.enemy('pigeon', 160); b.decor('lamp', 162);
  b.liquid(164, 238, T.WATER); b.vehicle('riverboat', 164.5, 6, 1, { dx: 5.5, period: 7 }); b.coins(168, 173, 3); b.enemy('kite', 176, 5);
  b.slab(179, 190, 1, 2); b.checkpoint(180.5, 1); b.packet(184, 4); b.packet(185, 4, 'fishball'); b.enemy('pigeon', 187, 1);
  b.decor('eyelegs', 194.5, 0); b.wheel('capsule', 199, 10, 7, 8, 3, 20); b.vehicle('riverboat', 191.2, 6, 1, { dx: 10.6, period: 9 }); b.coins(198, 199, 9); b.coins(198, 199, 10); b.coins(193, 194, 16); b.coins(204, 205, 16); b.postcard(198.6, 20.2);
  b.slab(208, 218, 1, 2); b.checkpoint(209.5, 1); b.packet(212, 4, 'tea'); b.packet(213, 4); b.enemy('basket', 215, 1);
  b.vehicle('riverboat', 220, 6, 1, { dx: 3, period: 6 }); b.coins(221, 227, 4); b.vehicle('riverboat', 231, 6, 1, { dy: 1.5, period: 4 }); b.coins(232, 235, 5); b.enemy('kite', 236, 6);
  b.ground(239, 246); b.checkpoint(240.5); b.decor('lamp', 243); b.ground(247, 252, 3); b.ground(253, 263, 6); b.enemy('pigeon', 250, 3); b.enemy('basket', 258, 6); b.brick(256, 260, 9); b.packet(258, 9, 'fishball'); b.coins(257, 259, 10);
  b.ledge('walkway', 264, 4, 9); b.coins(264, 267, 10); b.ledge('walkway', 269, 4, 7); b.coins(269, 272, 8); b.ground(268, 275, 3); b.enemy('trolley', 274, 3); b.ground(276, 283); b.packet(279, 3); b.packet(280, 3); b.enemy('pigeon', 282);

  // ---------- 3. Tower Bridge: up the deck, across the opening roads, then the Tower ----------
  b.ground(284, 296); b.checkpoint(285.5, 0, true); b.decor('plane', 287); b.packet(291, 3, 'tart'); b.enemy('basket', 294);
  b.ground(297, 301, 2); b.ground(302, 307, 4); b.coins(298, 300, 3); b.enemy('pigeon', 305, 4);
  b.liquid(308, 372, T.WATER); b.slab(308, 322, 6, 2); b.decor('bridgeTower', 312.5, 6); b.enemy('trolley', 320, 6); b.coins(309, 312, 7);
  b.vehicle('bascule', 323.4, 5, 6, { dy: 5, period: 5.5 }); b.vehicle('bascule', 330.6, 5, 6, { dy: 5, period: 5.5, phase: 0.18 }); b.coins(324, 334, 12);
  b.ledge('walkway', 319, 4, 13); b.ledge('walkway', 325, 9, 13); b.ledge('walkway', 336, 4, 13); b.coins(326, 332, 14); b.coins(319, 321, 14); b.postcard(338, 15.4);
  b.slab(336, 348, 6, 2); b.checkpoint(337.5, 6); b.decor('bridgeTower', 340.5, 6); b.enemy('basket', 346, 6); b.packet(343, 9); b.packet(344, 9, 'tea'); b.enemy('kite', 352, 10);
  b.slab(352, 355, 6, 2); b.slab(359, 362, 5, 2); b.slab(366, 368, 4, 2); b.coins(349, 351, 8); b.coins(356, 358, 8); b.coins(363, 365, 7); b.vehicle('riverboat', 352, 6, 1, { dx: 6, period: 9 });
  b.ground(369, 372, 2); b.ground(373, 387); b.checkpoint(374.5); b.decor('plane', 376); b.brick(379, 383, 3); b.packet(381, 3, 'fishball'); b.enemy('pigeon', 382); b.enemy('basket', 385);
  b.ground(388, 394, 3); b.decor('keep', 389, 3); b.ground(395, 402, 6); b.enemy('trolley', 400, 6); b.coins(396, 399, 7); b.checkpoint(396.5, 6);
  // From the Tower to the high terrace: ride the lift wheel, or bounce off the trampoline by the wall
  b.ground(403, 414, 4); b.wheel('lift', 408, 10.5, 4, 5, 3, 11); b.bounce(413, 2, 4); b.coins(413, 414, 8); b.coins(413, 414, 10); b.coins(407, 408, 17); b.coins(404, 405, 15); b.enemy('kite', 416, 17);
  b.ground(415, 449, 12); b.checkpoint(416.5, 12); b.packet(420, 15); b.packet(421, 15, 'fishball'); b.packet(422, 15); b.enemy('basket', 423, 12); b.enemy('pigeon', 426, 12);
  b.ledge('awning', 425, 3, 15); b.ledge('awning', 428, 3, 18); b.coins(425, 427, 16); b.coins(428, 430, 19);
  b.decor('shard', 435.4, 12);
  const top = (G - 12) * TS;
  b.d.goal = { x: 433 * TS + 6, top: top - 112, base: top, door: 438.7 * TS };

  // ---------- Underground: three round tunnels bored through the clay ----------
  b.room(456, 499, 23);
  b.carve(464, 5, 6.3); b.carve(479, 6, 7.2); b.carve(493, 5, 6.3); b.open(467, 474, 1, 4); b.open(484, 490, 1, 4); b.open(467, 474, 8, 10);
  b.decor('nottingGate', 461.4, 5.4); b.decor('westminsterSt', 489.8, 5.4); b.decor('bench', 460.6);
  b.vehicle('lift', 464.6, 3, 1, { dy: 6.5, period: 5.5 }); b.coins(465, 467, 9); b.coins(469, 473, 8); b.coins(469, 473, 1); b.enemy('pigeon', 467);
  b.vehicle('tubetrain', 474.8, 5, 2, { dx: 3.4, period: 5 }); b.brick(476, 482, 8); b.packet(479, 8, 'fishball'); b.coins(476, 482, 9); b.slab(468, 474, 8); b.postcard(479, 11.6); // a footway from the lift, one short hop from the bricks
  b.enemy('basket', 481, 9); b.coins(476, 482, 4);
  b.coins(485, 488, 2); b.enemy('pigeon', 490); b.coins(490, 494, 3); b.decor('exit', 492.6);
  b.d.warps = [
    { x: 91 * TS + 4, w: 40, y: G * TS, toX: 462 * TS, toY: G * TS, auto: false },
    { x: 494 * TS, w: 24, y: G * TS, toX: 142.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
