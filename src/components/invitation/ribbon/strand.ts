/** One length of ribbon, and how it moves once it is no longer tied. */

export const NODES = 340;
/** Distance between neighbouring nodes. */
export const SPACING = 3;
/** x, y, z · width direction x, y, z · width scale · pleating · light occlusion */
export const NODE_ATTRS = 9;

const GRAVITY = 1250;
/** Air resistance across the ribbon's face, and along it. The difference makes it flutter. */
const DRAG_FACE = 6.5;
const DRAG_EDGE = 0.5;
const STEP = 1 / 480;
/** Nodes wrapped behind the card edge, and how long they grip (seconds). */
const HELD_NODES = 15;
const HOLD_TIME = 0.34;
const MAX_SPEED = 1500;

export class Strand {
  readonly nodes = new Float32Array(NODES * NODE_ATTRS);
  private readonly velocity = new Float32Array(NODES * 3);
  private readonly before = new Float32Array(NODES * 3);
  private readonly behind = new Uint8Array(NODES);
  free = false;
  private freeTime = 0;
  private carry = 0;

  constructor(
    readonly side: -1 | 1,
    public count: number,
  ) {}

  /** Records how fast each node is travelling, so falling continues the pull smoothly. */
  track(previous: Float32Array, dt: number) {
    for (let i = 0; i < this.count; i++) {
      for (let a = 0; a < 3; a++) {
        const v = (this.nodes[i * NODE_ATTRS + a]! - previous[i * NODE_ATTRS + a]!) / dt;
        this.velocity[i * 3 + a] = Math.max(-520, Math.min(520, v * 0.75));
      }
    }
  }

  release() {
    this.free = true;
    for (let i = 0; i < this.count; i++) {
      this.behind[i] = this.nodes[i * NODE_ATTRS + 2]! < 0.5 ? 1 : 0;
    }
  }

  fall(dt: number, half: number, halfHeight: number) {
    this.carry += dt;
    while (this.carry >= STEP) {
      this.carry -= STEP;
      this.freeTime += STEP;
      this.substep(half, halfHeight);
    }
    this.relax(dt);
  }

  /** Highest point of the strand; used to tell when it has left the screen. */
  top() {
    let y = -Infinity;
    for (let i = 0; i < this.count; i++) y = Math.max(y, this.nodes[i * NODE_ATTRS + 1]!);
    return y;
  }

  private substep(half: number, halfHeight: number) {
    const { nodes: n, velocity: v, before: b, count, side } = this;
    const S = NODE_ATTRS;
    const t = this.freeTime;
    // The end folded round the card edge holds by friction for a moment, then slips free.
    const held = t < HOLD_TIME ? HELD_NODES : 0;
    const faceLoss = 1 - Math.exp(-DRAG_FACE * STEP);
    const edgeLoss = 1 - Math.exp(-DRAG_EDGE * STEP);

    for (let i = held; i < count; i++) {
      const o = i * S;
      const k = i * 3;
      const p = Math.max(0, i - 1) * S;
      const q = Math.min(count - 1, i + 1) * S;
      const tx = n[q]! - n[p]!;
      const ty = n[q + 1]! - n[p + 1]!;
      const tz = n[q + 2]! - n[p + 2]!;
      const wx = n[o + 3]!;
      const wy = n[o + 4]!;
      const wz = n[o + 5]!;
      let nx = ty * wz - tz * wy;
      let ny = tz * wx - tx * wz;
      let nz = tx * wy - ty * wx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl;
      ny /= nl;
      nz /= nl;
      // Gentle eddies in the air, relative to which the ribbon feels resistance.
      const ax = Math.sin(n[o + 1]! / 55 + t * 4 + side) * 34;
      const az = Math.cos(n[o + 1]! / 42 + n[o]! / 60 + t * 5) * 95;
      const rx = v[k]! - ax;
      const ry = v[k + 1]!;
      const rz = v[k + 2]! - az;
      const face = (rx * nx + ry * ny + rz * nz) * faceLoss;
      v[k] = v[k]! - nx * face - rx * edgeLoss;
      v[k + 1] = v[k + 1]! - ny * face - ry * edgeLoss - GRAVITY * STEP;
      v[k + 2] = v[k + 2]! - nz * face - rz * edgeLoss;
      const speed = Math.hypot(v[k]!, v[k + 1]!, v[k + 2]!);
      const limit = speed > MAX_SPEED ? MAX_SPEED / speed : 1;
      for (let a = 0; a < 3; a++) {
        v[k + a] = v[k + a]! * limit;
        b[k + a] = n[o + a]!;
        n[o + a] = n[o + a]! + v[k + a]! * STEP;
      }
    }

    for (let pass = 0; pass < 5; pass++) {
      const forward = pass % 2 === 0;
      for (let j = 0; j < count - 1; j++) {
        const i = forward ? j : count - 2 - j;
        this.link(i, i + 1, SPACING, 1, false, held);
      }
      // Satin resists sharp folds, so curls open out instead of crumpling.
      for (let i = held; i < count - 3; i++) this.link(i, i + 3, SPACING * 2.95, 0.14, true, held);
      for (let i = held; i < count - 12; i += 2)
        this.link(i, i + 12, SPACING * 10.6, 0.05, true, held);
    }

    for (let i = held; i < count; i++) {
      const o = i * S;
      const overCard = Math.abs(n[o]!) < half && Math.abs(n[o + 1]!) < halfHeight;
      if (!overCard) this.behind[i] = 0;
      else if (!this.behind[i] && n[o + 2]! < 9) n[o + 2] = 9;
      for (let a = 0; a < 3; a++) v[i * 3 + a] = (n[o + a]! - b[i * 3 + a]!) / STEP;
    }

    // Internal friction: neighbouring parts of the cloth cannot vibrate against each other.
    for (let i = held + 1; i < count - 1; i++) {
      for (let k = i * 3; k < i * 3 + 3; k++) {
        v[k] = v[k]! * 0.7 + (v[k - 3]! + v[k + 3]!) * 0.15;
      }
    }
  }

  private link(
    i: number,
    j: number,
    rest: number,
    stiffness: number,
    onlyPush: boolean,
    held: number,
  ) {
    const n = this.nodes;
    const p = i * NODE_ATTRS;
    const q = j * NODE_ATTRS;
    const dx = n[q]! - n[p]!;
    const dy = n[q + 1]! - n[p + 1]!;
    const dz = n[q + 2]! - n[p + 2]!;
    const d = Math.hypot(dx, dy, dz) || 1e-4;
    if (onlyPush && d >= rest) return;
    const f = ((d - rest) / d) * stiffness;
    if (j < held) return;
    const a = i < held ? 0 : 0.5;
    const c = 1 - a;
    n[p] = n[p]! + dx * f * a;
    n[p + 1] = n[p + 1]! + dy * f * a;
    n[p + 2] = n[p + 2]! + dz * f * a;
    n[q] = n[q]! - dx * f * c;
    n[q + 1] = n[q + 1]! - dy * f * c;
    n[q + 2] = n[q + 2]! - dz * f * c;
  }

  /** Twists even out along the ribbon and the gathers at the knot open up. */
  private relax(dt: number) {
    const n = this.nodes;
    const S = NODE_ATTRS;
    const open = 1 - Math.exp(-dt * 7);
    for (let pass = 0; pass < 14; pass++) {
      for (let i = 1; i < this.count - 1; i++) {
        const o = i * S;
        // Keep the width square to the direction of travel, so the ribbon turns rather than pinches.
        const tx = n[o + S]! - n[o - S]!;
        const ty = n[o + S + 1]! - n[o - S + 1]!;
        const tz = n[o + S + 2]! - n[o - S + 2]!;
        const along =
          (n[o + 3]! * tx + n[o + 4]! * ty + n[o + 5]! * tz) / (tx * tx + ty * ty + tz * tz || 1);
        n[o + 3] = n[o + 3]! - tx * along;
        n[o + 4] = n[o + 4]! - ty * along;
        n[o + 5] = n[o + 5]! - tz * along;
        for (let a = 3; a < 6; a++) {
          n[o + a] = n[o + a]! * 0.5 + (n[o - S + a]! + n[o + S + a]!) * 0.25;
        }
        const l = Math.hypot(n[o + 3]!, n[o + 4]!, n[o + 5]!);
        if (l > 0.05) for (let a = 3; a < 6; a++) n[o + a] = n[o + a]! / l;
      }
    }
    const end = (this.count - 1) * S;
    for (let a = 3; a < 6; a++) {
      n[a] = n[S + a]!;
      n[end + a] = n[end - S + a]!;
    }
    for (let i = 0; i < this.count; i++) {
      const o = i * S;
      n[o + 6] = n[o + 6]! + (1 - n[o + 6]!) * open;
      n[o + 7] = n[o + 7]! * (1 - open * 0.8);
      n[o + 8] = n[o + 8]! + (1 - n[o + 8]!) * open;
    }
  }
}
