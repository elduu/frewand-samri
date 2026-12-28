import emboss from "@/assets/invitation/emboss.webp";
import paper from "@/assets/invitation/paper.webp";
import { wedding } from "@/config/wedding";

const DOOR =
  "absolute inset-y-0 w-1/2 transition-transform duration-[2300ms] ease-[cubic-bezier(.6,.02,.3,1)] [backface-visibility:hidden] motion-reduce:duration-0";

/** Folded panel: two inner flaps with the outer flap lying over them. */
function Folds({ side }: { side: "left" | "right" }) {
  const id = `fold-${side}`;
  return (
    <svg
      className={`absolute inset-0 w-full h-full ${side === "right" ? "-scale-x-100" : ""}`}
      viewBox="0 0 180 640"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${id}-paper`} width="150" height="150" patternUnits="userSpaceOnUse">
          <image href={paper} width="150" height="150" />
        </pattern>
        <linearGradient id={`${id}-inner`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".42" stopColor="#a97f55" stopOpacity=".12" />
          <stop offset=".58" stopColor="#a97f55" stopOpacity=".2" />
          <stop offset="1" stopColor="#c9a27a" stopOpacity=".14" />
        </linearGradient>
        <linearGradient id={`${id}-outer`} x1="0" y1="0" x2="1" y2=".25">
          <stop offset="0" stopColor="#b48a5f" stopOpacity={side === "left" ? 0.1 : 0.26} />
          <stop offset=".55" stopColor="#fff" stopOpacity={side === "left" ? 0.34 : 0.06} />
          <stop offset="1" stopColor="#fff" stopOpacity={side === "left" ? 0.5 : 0.16} />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-10%" width="150%" height="125%">
          <feDropShadow dx="1" dy="5" stdDeviation="5" floodColor="#7a5230" floodOpacity=".38" />
        </filter>
      </defs>
      <rect width="180" height="640" fill={`url(#${id}-paper)`} />
      <rect width="180" height="640" fill={`url(#${id}-inner)`} />
      <g filter={`url(#${id}-shadow)`}>
        <path d="M0 0 L4 0 L180 276 L180 364 L4 640 L0 640Z" fill={`url(#${id}-paper)`} />
      </g>
      <path d="M0 0 L4 0 L180 276 L180 364 L4 640 L0 640Z" fill={`url(#${id}-outer)`} />
      {/* Paper thickness: a lit upper edge and a warm core line */}
      <path d="M4 0 L180 276" stroke="#fffaf0" strokeWidth="2.6" fill="none" />
      <path d="M5.5 -1 L181 274" stroke="#d3ad7c" strokeWidth="1" fill="none" />
      <path d="M180 364 L4 640" stroke="#cda274" strokeWidth="2.2" fill="none" />
      <path d="M178.5 363 L2 639" stroke="#fff6e8" strokeWidth="1" fill="none" />
    </svg>
  );
}

function Monogram() {
  return (
    <div className="absolute top-[6.5%] inset-x-0 flex flex-col items-center [filter:drop-shadow(0_1px_0_#fff8ea)]">
      <p className="font-script leading-none text-[calc(var(--card-w)*0.155)] px-3 pt-1 pb-2 bg-[linear-gradient(115deg,#6d5120,#b18a45_35%,#7c5d28_60%,#c39c58)] bg-clip-text text-transparent">
        {wedding.groom[0]}&amp;{wedding.bride[0]}
      </p>
      <svg
        className="w-[46%] -mt-1 text-[#917038]"
        viewBox="0 0 90 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <path d="M4 5 Q40 34 86 8" />
        {[
          [14, 12, -100],
          [25, 17, -75],
          [37, 20, -110],
          [50, 20.5, -65],
          [62, 18.5, -100],
          [74, 14, -60],
        ].map(([x, y, a], i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path d="M0 0 C3 -4 8 -3 11 0 C8 3 3 3 0 0Z" fill="currentColor" />
            <path d="M-1 0 L-6 1.5" />
            <circle cx={-7.5} cy={1.8} r={i % 2 ? 1.3 : 1.7} fill="currentColor" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Two folded doors that close over the invitation card. */
export function EnvelopeDoors({ open }: { open: boolean }) {
  return (
    <>
      <div className={`${DOOR} left-0 origin-left ${open ? "[transform:rotateY(-108deg)]" : ""}`}>
        <Folds side="left" />
        <span
          className={`absolute inset-0 bg-linear-to-r from-[#7a5230]/45 to-[#7a5230]/5 transition-opacity duration-[1500ms] ease-in ${open ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      <div
        className={`${DOOR} right-0 origin-right delay-150 ${open ? "[transform:rotateY(108deg)]" : ""}`}
      >
        <Folds side="right" />
        <img
          src={emboss}
          alt=""
          className="absolute right-[2%] top-[21%] w-[88%] h-auto pointer-events-none"
        />
        <Monogram />
        <span
          className={`absolute inset-0 bg-linear-to-l from-[#6b4526]/50 to-[#6b4526]/15 transition-opacity duration-[1500ms] ease-in ${open ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      {/* Gap between the closed doors */}
      <span
        className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-[5px] bg-[linear-gradient(90deg,#c39a6a00,#7b5128_45%,#5f3c1b_60%,#fff3df)] transition-opacity duration-300 ${open ? "opacity-0" : "opacity-90"}`}
      />
    </>
  );
}
