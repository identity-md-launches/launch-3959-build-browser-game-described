// Where everything in the cove stands, and the numbers a run is tuned by.
// The seabed is a function, so the world, the animals and the diver agree on it.

import type { RunOptions } from '../platform/kit/types';

/** How far from the centre the diver and the seahorses can go. */
export const REACH = 50;
export const START = { x: 0, z: 27 };
export const DEN = { x: 36, z: -34 };
export const PEN_RADIUS = 5;
/** A herded seahorse this near the centre of an open pen is penned. */
export const PEN_TAKES = PEN_RADIUS - 1.1;
/** Half the angle of a pen's mouth, as seen from its centre. */
export const PEN_MOUTH = 0.62;
export const PEN_SPOTS: Array<{ x: number; z: number }> = [{ x: -2, z: -38 }, { x: -35, z: 17 }, { x: 36, z: 15 }];
export const PEN_NAMES: string[] = ['north', 'west', 'east'];
/** The pen that is lit first, near where the first seahorses are. The others wait for it. */
export const FIRST_PEN = 1;
/** Where the seahorses come in, three to a group, a wave at a time: to the west, then the east, then the north by the den. */
export const HERD_WAVES: Array<Array<{ x: number; z: number }>> = [
  [{ x: -8, z: 15 }, { x: -22, z: 9 }, { x: -6, z: 31 }, { x: -31, z: 28 }],
  [{ x: 14, z: 10 }, { x: 25, z: 31 }, { x: 24, z: -9 }, { x: 40, z: 5 }],
  [{ x: -20, z: -30 }, { x: 5, z: -14 }, { x: 24, z: -29 }, { x: -33, z: -27 }],
];
/** Cracks in the seabed that breathe out air. */
export const VENT_SPOTS: Array<{ x: number; z: number }> = [{ x: 1, z: 10 }, { x: -20, z: 13.5 }, { x: 29, z: -7 }, { x: -13, z: -34 }];
export const KELP_GROVES: Array<{ x: number; z: number; r: number }> = [
  { x: -13, z: 3, r: 6 }, { x: 6, z: 1, r: 4.5 }, { x: 22, z: 1, r: 6 }, { x: -28, z: -14, r: 7 }, { x: -9, z: -23, r: 5.5 },
  { x: 14, z: -24, r: 6.5 }, { x: -19, z: 25, r: 5.5 }, { x: 18, z: 25, r: 6 }, { x: -42, z: 0, r: 6 }, { x: 43, z: -5, r: 5.5 },
  { x: -27, z: -38, r: 6 }, { x: 18, z: -43, r: 5 }, { x: -20, z: 43, r: 6 }, { x: 19, z: 43, r: 6 }, { x: 0, z: 46, r: 4.5 }, { x: 44, z: 28, r: 4.5 },
];
export const BOULDERS: Array<{ x: number; z: number; r: number }> = [
  { x: -3, z: -5, r: 2.6 }, { x: 28, z: -20, r: 2.8 }, { x: -31, z: 4, r: 2.4 }, { x: 9, z: 18, r: 1.9 }, { x: -10, z: 34, r: 2.4 },
  { x: 27, z: 36, r: 2.8 }, { x: -44, z: -20, r: 3 }, { x: 12, z: -33, r: 1.9 }, { x: -13, z: -13, r: 1.7 }, { x: 33, z: 2, r: 1.8 },
];

export const RULES = {
  herd: 30,
  penHolds: 8,
  tideStart: 100,
  tidePerPen: 20,
  /** Pen another within this many seconds and it counts as brought in together. */
  chainTime: 4.5,
  chainMost: 5,
  swim: 6.6,
  kick: 15,
  kickTime: 0.28,
  kickRest: 2.2,
  chimeReach: 13,
  /** How many follow one chime: the nearest. */
  chimeHolds: 4,
  chimeTime: 5.5,
  chimeRest: 10,
  flareReach: 11,
  flareCharges: 2,
  flareRest: 14,
  /** What each hurt costs of a full tank. */
  bite: 0.22,
  sting: 0.13,
  kickAir: 0.012,
  /** The lantern held up: how far it calls, how fast the diver swims with it, and how much faster the air goes. */
  lureReach: 11,
  lureSwim: 0.62,
  lureAir: 3.2,
  /** A vent: how near to be, tank per second, how much of a tank it holds, and seconds to fill again. */
  ventReach: 3,
  ventFlow: 0.26,
  ventHolds: 0.8,
  ventRest: 34,
  /** The moray with a seahorse in its jaws: slow enough to be caught. Then the seconds it stays in before it comes out again. */
  morayCarry: 3.3,
  morayRest: 17,
  jellyReach: 2.1,
  /** A jellyfish lit by a flare stings this many times further. */
  jellyLit: 1.9,
  /** How long the last pen has to be held, with all three shut. */
  hold: 35,
} as const;

/** What the choice on the title screen changes. */
export interface Water {
  /** Seconds each seahorse holds the tide back. */
  tidePerSeahorse: number;
  /** Seconds a full tank lasts at an easy swim. */
  tank: number;
  /** The moray's speed and patience. */
  moray: number;
  /** Jellyfish after the first pen, and after the sixteenth seahorse. */
  jellies: [number, number];
  /** Seconds a crab takes to cut a net, and seconds between crabs. */
  snip: number;
  crabRest: number;
  /** Rams a net takes before it gives. */
  rams: number;
  /** While the tide turns, the most seconds a net may stand open in all. */
  grace: number;
  score: number;
}
const STEADY: Water = { tidePerSeahorse: 8, tank: 105, moray: 0.95, jellies: [3, 5], snip: 10, crabRest: 26, rams: 2, grace: 70, score: 1 };
const GENTLE: Water = { tidePerSeahorse: 13, tank: 160, moray: 0.8, jellies: [2, 3], snip: 16, crabRest: 45, rams: 3, grace: 100, score: 0.7 };
const FIERCE: Water = { tidePerSeahorse: 6, tank: 80, moray: 1.12, jellies: [5, 8], snip: 8, crabRest: 20, rams: 2, grace: 65, score: 1.5 };
export const WATER_OPTION = { id: 'water', label: 'Water', choices: [{ id: 'steady', label: 'Steady' }, { id: 'gentle', label: 'Gentle' }, { id: 'fierce', label: 'Fierce' }] };
export function waterFor(options: RunOptions): Water {
  const choice = options.water;
  return choice === 'gentle' ? GENTLE : choice === 'fierce' ? FIERCE : STEADY;
}
export const NEEDED = PEN_SPOTS.length * RULES.penHolds;

const smooth = (a: number, b: number, v: number): number => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Height of the seabed. Low dunes inside the cove, rising to a wall around it, level under each pen. */
export function seabed(x: number, z: number): number {
  const r = Math.hypot(x, z);
  let h = Math.sin(x * 0.11 + 1.3) * Math.cos(z * 0.09) * 0.8 + Math.sin(x * 0.23 - z * 0.17) * 0.35;
  let level = 1;
  for (const p of PEN_SPOTS) level = Math.min(level, smooth(PEN_RADIUS + 1, PEN_RADIUS + 7, Math.hypot(x - p.x, z - p.z)));
  h *= level;
  if (r > 52) h += Math.pow(r - 52, 1.3) * 0.36 * (1 + 0.25 * Math.sin(Math.atan2(z, x) * 9));
  return h;
}

/** 0 in open water, up to 1 in the middle of a grove. */
export function kelpAt(x: number, z: number): number {
  let most = 0;
  for (const g of KELP_GROVES) most = Math.max(most, 1 - smooth(g.r * 0.5, g.r + 0.6, Math.hypot(x - g.x, z - g.z)));
  return most;
}

/** Turn from one heading towards another by at most `most`. */
export function turnTo(from: number, to: number, most: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return from + Math.max(-most, Math.min(most, d));
}
