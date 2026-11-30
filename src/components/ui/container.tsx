import type { ReactNode } from "react";

/** Page width with the side edge: 16px on phones, 64px on desktop. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}
