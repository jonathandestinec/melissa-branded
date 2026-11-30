import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * primary: orange, ONLY for Enquire. One per screen.
 * dark:    navy, the main non-enquiry action ("Find my package").
 * soft:    card-stock grey, secondary ("Ask again").
 * light:   white pill sitting on a photo.
 */
type Variant = "primary" | "dark" | "soft" | "light";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-6 text-[15px] font-semibold whitespace-nowrap transition-colors disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-orange text-white hover:bg-orange-dark",
  dark: "bg-navy text-white hover:bg-[#0e1628]",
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
