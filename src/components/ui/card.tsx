import type { ReactNode } from "react";

/** Light grey rounded panel on the white page (FAQ rows, package card, forms). */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card bg-mist p-6 ${className}`}>{children}</div>;
}
