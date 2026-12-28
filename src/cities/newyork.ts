import { G, T, TS } from '../sim/types';
import { CityBuilder } from './builder';

/** Layout idea: a city of heights. A long walk high over the East River, steam that lifts you to the signs, and set-back towers to go up and down. The hidden train is the 2/3 line, which really does join Clark St to Times Sq. */
export function newYork() {
  const b = new CityBuilder({ id: 'new-york', name: 'New York', zh: 'NYC', time: 330, cols: 482, mainCols: 434 });
  b.d.skin = { pigeon: 'rat', kite: 'gull', basket: 'trash', trolley: 'cart', tart: 'pizza', tea: 'coffee', fishball: 'bagel', ball: 'minibagel', postcard: 'postcardN', packet: 'apple', packet2: 'apple2', lantern0: 'signal0', lantern1: 'signal1' };
  b.d.zones = [
    { theme: 'brooklyn', x0: 0, x1: 167, name: 'Brooklyn', zh: '' },
    { theme: 'times', x0: 168, x1: 279, name: 'Times Square', zh: '' },
    { theme: 'empire', x0: 280, x1: 433, name: 'Empire State Building', zh: '' },
    { theme: 'clark', x0: 440, x1: 479, name: '2 and 3 trains', zh: '' },
  ];

  // ---------- 1. Brooklyn: a short street, then up and over the bridge ----------
  b.ground(0, 48); b.decor('stoop0', 1); b.decor('maple', 8);
  b.packet(13, 3); b.brick(16, 20, 3); b.packet(18, 3, 'fishball'); b.packet(18, 7, 'tart'); b.enemy('pigeon', 22);
  b.vent(25, 2, 0, 9); b.ledge('shed', 28, 8, 6); b.coins(29, 34, 7); b.postcard(33, 10.8); b.enemy('basket', 32); b.enemy('pigeon', 34, 7);
  b.checkpoint(38.5); b.decor('subIn', 41); b.enemy('pigeon', 46);
  b.ground(49, 55, 2); b.ground(56, 63, 4); b.coins(50, 53, 3); b.coins(57, 61, 5); b.enemy('basket', 59, 4);
  b.liquid(64, 142, T.WATER); b.decor('bridge', 68, 5); b.decor('bridge', 108, 5);
  for (const [x0, x1] of [[64, 77], [81, 90], [94, 97], [101, 112], [116, 119], [123, 126], [130, 142]]) b.slab(x0, x1, 6, 2);
  b.brick(68, 72, 9); b.packet(70, 9, 'tart'); b.enemy('pigeon', 73, 6); b.enemy('trolley', 77, 6); b.enemy('basket', 88, 6); b.coins(82, 86, 7); b.enemy('kite', 99, 9);
  b.coins(94, 97, 9); b.checkpoint(102.5, 6); b.packet(106, 9); b.packet(107, 9, 'fishball'); b.packet(108, 9); b.enemy('trolley', 111, 6); b.enemy('kite', 124, 9); b.coins(116, 119, 9); b.coins(123, 126, 9);
  b.vehicle('nyferry', 72, 6, 2, { dx: 24, period: 22 }); b.vehicle('nyferry', 108, 6, 2, { dx: 22, period: 20 });
  b.enemy('basket', 138, 6); b.enemy('pigeon', 141, 6); b.packet(134, 9, 'tea');
  b.ground(143, 147, 4); b.ground(148, 152, 2); b.ground(153, 167); b.checkpoint(154.5); b.decor('stoop1', 156); b.decor('maple', 162.5); b.enemy('trolley', 164); b.coins(144, 146, 5); b.coins(149, 151, 3);

  // ---------- 2. Times Square: steam up to the signs, then a traffic jam ----------
  b.ground(168, 186); b.checkpoint(169.5, 0, true); b.decor('subOut', 171); b.decor('shop0', 175);
  b.brick(180, 184, 3); b.packet(182, 3); b.packet(182, 7, 'tart'); b.enemy('basket', 183); b.enemy('pigeon', 185);
  b.liquid(187, 214, T.ROAD); b.vehicle('cab', 187.5, 4, 0, { dx: 2, period: 4.5 });
  b.ground(194, 198); b.vent(195, 2, 0, 10); b.coins(195, 196, 4); b.coins(195, 196, 6);
  b.ledge('sign', 199, 3, 8, 'PIZZA', '#ff8a5a'); b.ledge('sign', 204, 3, 9, 'JAZZ', '#6fd8f0'); b.ledge('sign', 209, 3, 7, 'DINER', '#ff6fb0'); b.coins(199, 201, 9); b.coins(204, 206, 10); b.coins(209, 211, 8);
  b.vehicle('cab', 199.5, 4, 0, { dx: 2.5, period: 5 }); b.vehicle('citybus', 207.5, 5, 2, { dx: 1.5, period: 5 }); b.enemy('kite', 214, 5);
  b.ground(215, 228); b.checkpoint(216.5); b.ledge('shed', 219, 5, 3); b.ledge('shed', 223, 4, 6); b.coins(219, 222, 4); b.packet(224, 10, 'fishball'); b.coins(223, 226, 7); b.enemy('pigeon', 221); b.enemy('trolley', 227);
  b.liquid(229, 262, T.ROAD);
  b.vehicle('cab', 229.5, 4, 0, { dx: 1, period: 3.5 }); b.vehicle('citybus', 235.5, 5, 2, { dx: 1, period: 4 }); b.vehicle('cab', 242.5, 4, 0, { dx: 1, period: 3.5, phase: 0.5 }); b.vehicle('tourbus', 248.5, 7, 2, { mode: 'ride', dx: 7, period: 4 });
  b.ledge('sign', 239, 3, 6, 'HOTEL', '#ffd04a'); b.postcard(240, 10.4); b.coins(230, 233, 3); b.coins(243, 246, 3); b.coins(252, 258, 5); b.enemy('kite', 252, 6);
  b.ground(263, 279); b.checkpoint(264.5); b.decor('shop1', 266); b.enemy('basket', 272);
  // Two ways up the first tower: climb the sheds, or lean on the wall in the steam
  b.ledge('shed', 269, 4, 3); b.ledge('shed', 273, 4, 6); b.coins(270, 271, 4); b.coins(274, 275, 7); b.vent(278, 2, 0, 11); b.coins(278, 279, 3); b.coins(278, 279, 5);

  // ---------- 3. Empire State Building: set-back towers, up and down ----------
  b.ground(280, 290, 8); b.checkpoint(281.5, 8, true); b.packet(285, 11, 'tart'); b.enemy('pigeon', 288, 8);
  b.ground(291, 298, 11); b.decor('vent', 293, 11); b.enemy('basket', 296, 11); b.ground(299, 309, 14); b.decor('tank', 301, 14); b.brick(303, 307, 17); b.packet(305, 17, 'fishball'); b.enemy('trolley', 308, 14);
  b.ground(313, 319, 9); b.enemy('pigeon', 317, 9); b.coins(310, 312, 14); b.ground(323, 333, 3); b.checkpoint(324.5, 3); b.enemy('basket', 328, 3); b.ledge('shed', 326, 4, 6); b.coins(327, 328, 7);
  b.vent(331, 2, 3, 12); b.coins(331, 332, 7); b.coins(331, 332, 9); b.ledge('sign', 334, 3, 9, 'DELI', '#8fe07a'); b.coins(334, 336, 10); b.vehicle('gondola', 338.5, 3, 9, { dy: 6.5, period: 5.5 }); b.coins(339, 340, 18);
  b.ground(343, 355, 15); b.checkpoint(344.5, 15); b.decor('tank', 350, 15); b.packet(347, 18); b.packet(348, 18, 'tea'); b.enemy('basket', 351, 15); b.enemy('trolley', 354, 15);
  b.vehicle('gondola', 356.5, 3, 15, { dx: 3.5, period: 5 }); b.vehicle('gondola', 364.5, 3, 15, { dx: 3.5, dy: -2, period: 5, phase: 0.5 }); b.coins(358, 361, 18); b.coins(365, 369, 17); b.enemy('kite', 369, 18);
  b.ground(372, 382, 11); b.enemy('pigeon', 375, 11); b.vent(379, 2, 11, 18); b.coins(379, 380, 15); b.postcard(379, 20.4); b.ledge('sign', 375, 3, 13, 'JAZZ', '#6fd8f0');
  b.ledge('sign', 383, 3, 14, 'BAGEL', '#ffd04a'); b.coins(383, 385, 15);
  b.ground(389, 433, 15); b.checkpoint(390.5, 15); b.packet(395, 18); b.packet(396, 18, 'fishball'); b.packet(397, 18); b.enemy('basket', 398, 15); b.enemy('pigeon', 402, 15);
  b.vent(408, 2, 15, 21.6); b.coins(408, 409, 18); b.coins(408, 409, 20);
  b.decor('empireState', 418.5, 15);
  const top = (G - 15) * TS;
  b.d.goal = { x: 413 * TS + 6, top: top - 112, base: top, door: 421.9 * TS };

  // ---------- Underground: the 2 and 3 trains, a walkway over the tunnel ----------
  b.room(440, 479, 12);
  b.decor('clarkSt', 440.4, 4.6); b.decor('timesSq', 470.2, 4.6); b.decor('bench', 442); b.decor('exit', 475);
  b.vent(447, 2, 0, 7); b.coins(447, 448, 3); b.slab(450, 457, 5); b.slab(461, 468, 5);
  b.coins(451, 456, 6); b.packet(454, 8, 'fishball'); b.enemy('pigeon', 456, 5); b.coins(458, 460, 7); b.coins(462, 465, 6); b.postcard(467, 7.4);
  b.vehicle('nytrain', 450, 7, 2, { mode: 'ride', dx: 12.5, period: 6 }); b.coins(458, 460, 3); b.coins(463, 467, 3); b.enemy('basket', 471); b.coins(471, 474, 1);
  b.d.warps = [
    { x: 41 * TS + 4, w: 40, y: G * TS, toX: 442 * TS, toY: G * TS, auto: false },
    { x: 476.8 * TS, w: 24, y: G * TS, toX: 172.4 * TS, toY: G * TS, auto: true },
  ];
  return b.d;
}
