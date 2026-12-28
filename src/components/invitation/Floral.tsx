const petals = [0, 72, 144, 216, 288];
const leaves: [number, number][] = [
  [70, 26],
  [52, 32],
  [100, 22],
  [96, 46],
  [90, 64],
];

/** Decorative corner flourish for the invitation card. */
export function Floral({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      aria-hidden="true"
    >
      <path d="M118 2 C90 20 70 30 40 34 M118 2 C100 30 90 50 86 80" />
      {leaves.map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y} q-8 -10 -2 -16 q8 6 2 16 M${x} ${y} q10 -4 14 4 q-8 4 -14 -4`}
        />
      ))}
      <g transform="translate(104 16)">
        {petals.map((r) => (
          <ellipse key={r} rx="5" ry="10" cy="-8" transform={`rotate(${r})`} />
        ))}
        <circle r="3" fill="currentColor" />
      </g>
      <g transform="translate(78 44) scale(.6)">
        {petals.map((r) => (
          <ellipse key={r} rx="5" ry="10" cy="-8" transform={`rotate(${r})`} />
        ))}
        <circle r="3" fill="currentColor" />
      </g>
    </svg>
  );
}
