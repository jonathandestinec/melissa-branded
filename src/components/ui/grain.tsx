import { useId } from "react";

/**
 * Fine film grain laid over a photo, so every photo on the site reads as one set.
 * Put it inside a `relative overflow-hidden` box, after the image.
 */
export function Grain({ opacity = 0.18 }: { opacity?: number }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full mix-blend-overlay"
      style={{ opacity }}
    >
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}
