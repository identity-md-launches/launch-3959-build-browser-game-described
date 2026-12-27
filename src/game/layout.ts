// Where everything in the cove stands, and the numbers a run is tuned by.
// The seabed is a function, so the world, the animals and the diver agree on it.

/** How far from the centre the diver and the seahorses can go. */
export const REACH = 50;
export const START = { x: 0, z: 27 };
export const DEN = { x: 36, z: -34 };
export const PEN_RADIUS = 5;
/** Half the angle of a pen's mouth, as seen from its centre. */
export const PEN_MOUTH = 0.62;
export const PEN_SPOTS: Array<{ x: number; z: number }> = [{ x: -2, z: -38 }, { x: -35, z: 17 }, { x: 36, z: 15 }];
/** Where the seahorses start, three to a group. */
export const HERD_SPOTS: Array<{ x: number; z: number }> = [
  { x: -9, z: 14 }, { x: 14, z: 11 }, { x: -21, z: -5 }, { x: 22, z: -10 }, { x: -19, z: -30 }, { x: 5, z: -14 }, { x: -29, z: 34 }, { x: 24, z: 30 },
];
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
  herd: 24,
  penHolds: 6,
  tideStart: 100,
  tidePerSeahorse: 9,
  tidePerPen: 25,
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
  bite: 0.25,
} as const;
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
