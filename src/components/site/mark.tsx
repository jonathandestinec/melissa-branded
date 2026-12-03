import Image from "next/image";

/** The MB monogram from Melissa's logo. `size` is the height in pixels; `light` for dark grounds. */
export function Mark({ size = 26, light = false }: { size?: number; light?: boolean }) {
  return (
    <Image
      src={light ? "/brand/logo-mark-light.png" : "/brand/logo-mark.png"}
      alt=""
      aria-hidden="true"
      width={Math.round(size * (564 / 368))}
      height={size}
      priority
    />
  );
}
