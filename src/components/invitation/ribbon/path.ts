/**
 * Shape of the tied bow, as two continuous strands.
 *
 * Each strand is one length of ribbon: it wraps the card edge, crosses to the
 * knot, forms the loop on the far side, returns and leaves as a tail. Nodes sit
 * at fixed distances along the strand, so when a loop gets smaller the spare
 * ribbon really does slide through the knot and out into the tail.
 *
 * Units: 360 = card width. Origin = card centre, y up, z towards the viewer.
 */
import { NODES, NODE_ATTRS, SPACING, type Strand } from "./strand";

const TAIL_REST = 178;
const TAIL_STEPS = [26, 58, 96, 138, 182, 232, 290, 360, 440, 540, 700];

/** x, y, z · width direction x, y, z · width scale · pleating · light occlusion */
type Knot = [number, number, number, number, number, number, number, number, number];

export interface BowPose {
  /** 1 = full loop, 0 = pulled all the way through. */
  loop: number;
  /** 0 = tight knot, 1 = open. */
  slack: number;
  /** 0 = tail hangs, 1 = tail pulled outwards. */
  pull: number;
  time: number;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** `side` is where the band comes from: -1 left, 1 right. */
function controlPoints(side: -1 | 1, half: number, pose: BowPose) {
  const { loop, slack, pull, time } = pose;
  const right = side === 1;
  const pts: Knot[] = [
    [side * (half - 34), 0, -5, 0, 1, 0, 1, 0, 1],
    [side * (half - 8), 0, -4.5, 0, 1, 0, 1, 0, 1],
    [side * (half + 1.6), 0, -1, 0, 1, 0, 1, 0, 0.85],
    [side * (half - 7), 0, 3, 0, 1, 0, 1, 0, 1],
    [side * 140, 0, 3.4, 0, 1, 0.03, 1, 0.02, 1],
    [side * 92, 0.4, 5, 0, 1, 0.04, 0.95, 0.14, 1],
    [side * 46, 0.8, 9, 0, 1, 0, 0.72, 0.6, 0.88],
    [side * 12, 1, 14, 0, 1, 0, 0.42, 1, 0.5],
  ];

  if (right) {
    // This strand also makes the wrap at the front of the knot.
    const r = mix(21, 25, slack);
    const w = mix(0.76, 0.8, slack);
    const tilt = 0.12;
    pts.push(
      [-2, r * 0.75, 18, 1, tilt, 0, w * 0.8, 0.8, 0.5],
      [0, r, 38, 1, tilt, 0, w, 0.8, 0.72],
      [0.5, r * 0.55, 58 + slack * 8, 1, tilt, 0, w * 1.03, 0.66, 1],
      [0.5, -r * 0.5, 58 + slack * 8, 1, tilt, 0, w, 0.66, 1],
      [0, -r, 38, 1, tilt, 0, w * 0.92, 0.8, 0.7],
      [3, -r * 0.35, 20, 0.5, 0.8, 0, 0.42, 1, 0.45],
    );
  }

  // Loop, on the far side of the knot. It leaves at the back and returns in front.
  const out = -side;
  const breath = Math.sin(time * 1.15 + (right ? 1.3 : 0)) * 0.012;
  const angle = (right ? 0.44 : 0.17) + breath - (1 - loop) * 0.32;
  const reach = (right ? 118 : 126) * loop + 8;
  const open = Math.pow(loop, 0.55);
  const ux = Math.cos(angle) * out;
  const uy = Math.sin(angle);
  const at = (
    along: number,
    depth: number,
    width: number,
    pleat: number,
    ao: number,
    fan: number,
    sag = 0,
  ) => {
    const a = along * reach;
    const d = depth * open;
    // Width direction leans back so the inside of the loop is visible from the front.
    pts.push([
      ux * a + uy * out * d * 0.56,
      uy * a - d * 0.56 - sag * loop,
      30 + Math.min(1, along * 2.2) * 12 + d * 0.84,
      -uy * out + fan * out,
      0.9,
      0.42,
      width,
      pleat,
      ao,
    ]);
  };
  at(0.03, -3, 0.34, 1, 0.42, 0);
  at(0.25, -18, 0.66, 0.75, 0.55, 0.05);
  at(0.56, -35, 1.0, 0.28, 0.7, 0.08);
  at(0.85, -31, 1.04, 0.1, 0.82, 0.08, 2);
  at(1.01, -2, 1.04, 0.05, 0.96, 0.06, 5);
  at(0.88, 26, 1.04, 0.1, 1, 0.08, 7);
  at(0.57, 32, 1.02, 0.3, 1, 0.06, 4);
  at(0.26, 17, 0.68, 0.76, 0.9, 0.03);
  at(0.03, 3, 0.36, 1, 0.5, 0);

  const tailStart = pts.length;
  // Resting direction of each tail; the two are deliberately uneven, as if tied by hand.
  const across = right ? 0.55 : 0.68;
  const down = right ? 0.83 : 0.73;
  const pullAcross = right ? 0.5 : 0.84;
  const pullDown = right ? 0.86 : 0.54;
  for (const d of TAIL_STEPS) {
    const sway = Math.sin(time * 0.95 + d / 80 + side) * (d / 160) * 2.2 * (1 - pull);
    const wave = Math.sin(d / 34 + (right ? 0.4 : 2)) * 5;
    const x = side * mix(6 + d * across + wave, 4 + d * pullAcross, pull) + sway;
    const y = mix(-8 - d * down, -6 - d * pullDown, pull);
    const z = mix(24 + Math.cos(d / 36 + (right ? 0.3 : 1.4)) * 10, 34 + d * 0.1, pull);
    const twist = Math.sin(d / 44 + (right ? 0.2 : 1.1)) * mix(0.5, 0.35, pull);
    const flare = Math.min(1, 0.4 + d / 110);
    const near = Math.max(0, 1 - d / 105);
    pts.push([
      x,
      y,
      z,
      mix(down, pullDown, pull),
      side * mix(across, pullAcross, pull),
      twist,
      flare,
      near * 0.85 + 0.03,
      mix(1, 0.6, near),
    ]);
  }
  return { pts, tailStart };
}

const STEPS = 12;
const chord = (a: Knot, b: Knot) =>
  Math.max(0.01, Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])));

/** Walks a smooth curve through the points, reporting attributes and distance travelled. */
function walk(
  pts: Knot[],
  visit: (sample: number[], distance: number, segment: number) => boolean,
) {
  const cur = new Array<number>(NODE_ATTRS).fill(0);
  let px = pts[0]![0];
  let py = pts[0]![1];
  let pz = pts[0]![2];
  let distance = 0;
  for (let s = 0; s < pts.length - 1; s++) {
    const p1 = pts[s]!;
    const p2 = pts[s + 1]!;
    const p0 = pts[s - 1] ?? p1;
    const p3 = pts[s + 2] ?? p2;
    const d1 = chord(p1, p2);
    const d0 = s === 0 ? d1 : chord(p0, p1);
    const d2 = s === pts.length - 2 ? d1 : chord(p2, p3);
    for (let k = 1; k <= STEPS; k++) {
      const t = k / STEPS;
      const t2 = t * t;
      const t3 = t2 * t;
      const ease = 3 * t2 - 2 * t3;
      for (let a = 0; a < 3; a++) {
        const A = p0[a]!;
        const B = p1[a]!;
        const C = p2[a]!;
        const D = p3[a]!;
        const m1 = ((B - A) / d0 - (C - A) / (d0 + d1) + (C - B) / d1) * d1;
        const m2 = ((C - B) / d1 - (D - B) / (d1 + d2) + (D - C) / d2) * d1;
        cur[a] = (2 * t3 - 3 * t2 + 1) * B + (t3 - 2 * t2 + t) * m1 + ease * C + (t3 - t2) * m2;
      }
      for (let a = 3; a < NODE_ATTRS; a++) cur[a] = mix(p1[a]!, p2[a]!, ease);
      distance += Math.hypot(cur[0]! - px, cur[1]! - py, cur[2]! - pz);
      px = cur[0]!;
      py = cur[1]!;
      pz = cur[2]!;
      if (!visit(cur, distance, s)) return;
    }
  }
}

/** Number of nodes needed for a strand tied in its resting pose. */
export function restCount(side: -1 | 1, half: number) {
  const { pts, tailStart } = controlPoints(side, half, { loop: 1, slack: 0, pull: 0, time: 0 });
  let length = 0;
  walk(pts, (_, d, seg) => {
    length = d;
    return seg < tailStart - 1;
  });
  return Math.min(NODES, Math.ceil((length + TAIL_REST) / SPACING) + 1);
}

/** Lays the strand's nodes along the bow in the given pose. */
export function poseStrand(strand: Strand, half: number, pose: BowPose) {
  const { pts } = controlPoints(strand.side, half, pose);
  const { nodes, count } = strand;
  const prev: number[] = [...pts[0]!];
  let prevD = 0;
  let i = 0;
  walk(pts, (cur, d) => {
    while (i < count && i * SPACING <= d) {
      const f = d > prevD ? (i * SPACING - prevD) / (d - prevD) : 0;
      for (let a = 0; a < NODE_ATTRS; a++) {
        nodes[i * NODE_ATTRS + a] = mix(prev[a]!, cur[a]!, f);
      }
      i++;
    }
    for (let a = 0; a < NODE_ATTRS; a++) prev[a] = cur[a]!;
    prevD = d;
    return i < count;
  });
}
