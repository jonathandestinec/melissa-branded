import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * primary: orange, for an action on a white or grey ground (the advisor, the form).
 * dark:    navy, the main action in the header, hero, cards and on orange panels.
 * soft:    card-stock grey, secondary ("Ask again").
 * light:   white pill sitting on a photo.
 */
type Variant = "primary" | "dark" | "soft" | "light";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-6 text-[15px] font-semibold whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transform-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-white hover:bg-orange-dark hover:shadow-[0_10px_28px_rgb(239_108_26/0.32)]",
  dark: "bg-navy text-white hover:bg-[#0e1628] hover:shadow-[0_10px_28px_rgb(22_33_58/0.25)]",
  soft: "bg-stock text-navy font-medium hover:bg-line",
  light: "bg-white text-navy font-medium shadow-pill hover:bg-mist",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
