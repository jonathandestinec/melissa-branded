import Image from "next/image";

/** The MB monogram from Melissa's logo. `size` is the height in pixels. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={Math.round(size * (564 / 368))}
      height={size}
      priority
    />
  );
}
