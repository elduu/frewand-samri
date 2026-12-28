/** Plays the ribbon: resting bow → loops slide through the knot → free fall. */
import { poseStrand, restCount } from "./path";
import { createRenderer, type View } from "./renderer";
import { Strand } from "./strand";

const CARD_UNITS = 360;
/** Seconds for a loop to pull through the knot. */
const PULL = 1.75;
const STAGGER = 0.17;
/** Seconds after the knot lets go before the card may open. */
const OPEN_AFTER = 0.85;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

interface SceneOptions {
  canvas: HTMLCanvasElement;
  /** Element the ribbon is tied around; it must share the canvas centre. */
  card: HTMLElement;
  onUntied: () => void;
}

/** Returns null when WebGL 2 is unavailable. */
export function createRibbonScene({ canvas, card, onUntied }: SceneOptions) {
  const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const renderer = createRenderer(gl);
  const half = CARD_UNITS / 2;
  const strands = ([-1, 1] as const).map((side) => new Strand(side, restCount(side, half)));
  const previous = strands.map((s) => new Float32Array(s.nodes.length));
  const view: View = { halfWidth: 1, halfHeight: 1, cardHalfWidth: half, cardHalfHeight: 1 };

  let time = 0;
  let untieAt: number | null = null;
  let freedAt: number | null = null;
  let announced = false;
  let last: number | null = null;
  let frame = 0;
  const pointer = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };

  function measure() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    const unit = card.offsetWidth / CARD_UNITS;
    view.halfWidth = canvas.clientWidth / 2 / unit;
    view.halfHeight = canvas.clientHeight / 2 / unit;
    view.cardHalfHeight = card.offsetHeight / 2 / unit;
  }

  function update(dt: number) {
    time += dt;
    strands.forEach((strand, i) => {
      if (strand.free) {
        strand.fall(dt, half, view.cardHalfHeight);
        return;
      }
      const t = untieAt === null ? 0 : clamp01((time - untieAt - i * STAGGER) / PULL);
      // Friction holds the knot at first; once it slips, the ribbon runs.
      const slide = t * t * (2.1 - 1.1 * t);
      previous[i]!.set(strand.nodes);
      poseStrand(strand, half, {
        loop: 1 - slide * 0.97,
        slack: smooth(0.5, 1, t),
        pull: smooth(0, 0.7, t),
        time,
      });
      if (t >= 1) {
        strand.track(previous[i]!, dt);
        strand.release();
        freedAt = time;
      }
    });
  }

  function tick(now: number) {
    const dt = last === null ? 1 / 60 : Math.min(1 / 24, Math.max(0.001, (now - last) / 1000));
    last = now;
    update(dt);
    const falling = freedAt === null ? 0 : time - freedAt;
    if (!announced && strands.every((s) => s.free) && falling > OPEN_AFTER) {
      announced = true;
      onUntied();
    }
    lean.x += (pointer.x - lean.x) * Math.min(1, dt * 4);
    lean.y += (pointer.y - lean.y) * Math.min(1, dt * 4);
    renderer.render(
      strands,
      view,
      [-150 + Math.sin(time * 0.55) * 80 + lean.x * 150, 190 + lean.y * 90, 400],
      1 - smooth(OPEN_AFTER - 0.25, OPEN_AFTER + 0.05, falling),
    );
    const gone = strands.every((s) => s.free && s.top() < -view.halfHeight - 40);
    if (!gone) frame = requestAnimationFrame(tick);
    else gl!.clear(gl!.COLOR_BUFFER_BIT);
  }

  const observer = new ResizeObserver(measure);
  observer.observe(canvas);
  observer.observe(card);
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  measure();
  frame = requestAnimationFrame(tick);

  return {
    untie() {
      untieAt ??= time;
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    },
  };
}
