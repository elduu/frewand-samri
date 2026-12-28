export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`divider-ornament ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current/60" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />
      </svg>
      <span className="h-px w-16 bg-current/60" />
    </div>
  );
}
