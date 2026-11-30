/** Placeholder mark (navy tile, orange corner) until the clean logo file arrives. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="bg-navy flex items-end justify-end rounded-[7px] p-1"
      style={{ width: size, height: size }}
    >
      <span
        className="bg-orange rounded-[2px]"
        style={{ width: size * 0.34, height: size * 0.34 }}
      />
    </span>
  );
}
