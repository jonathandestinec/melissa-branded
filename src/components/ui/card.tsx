import type { ReactNode } from "react";

export function Card({
  children,
  highlight = false,
  className = "",
}: {
  children: ReactNode;
  /** Use for the recommended package. */
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-card bg-paper shadow-card border p-6 ${
        highlight ? "border-orange ring-orange/20 ring-2" : "border-line"
      } ${className}`}
    >
      {children}
    </div>
  );
}
