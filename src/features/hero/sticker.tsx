/** A hand-drawn star sticker: blue with a white die-cut edge. Decoration only. */
export function Sticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <path
        d="M60 6l14 34 36 4-27 24 8 36-31-19-31 19 8-36L10 44l36-4z"
        fill="#fff"
        stroke="#fff"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <path d="M60 14l11 28 30 3-23 20 7 30-25-16-25 16 7-30-23-20 30-3z" className="fill-blue" />
    </svg>
  );
}
