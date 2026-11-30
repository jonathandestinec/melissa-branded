import type { ReactNode } from "react";
import { Container } from "./container";

/** Every homepage block after the hero: 140px apart, serif heading, one line, one object. */
export function Section({
  id,
  title,
  intro,
  children,
  aside,
}: {
  id?: string;
  title?: string;
  intro?: string;
  /** Shown to the right of the heading on desktop (stacks on phones). */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 pt-24 sm:pt-[140px]">
      <Container>
        {(title || intro || aside) && (
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <header className="max-w-xl flex-1">
              {title && <h2 className="text-[34px] leading-[1.1] sm:text-5xl">{title}</h2>}
              {intro && <p className="text-body mt-4 text-[17px] leading-relaxed">{intro}</p>}
            </header>
            {aside}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

/** Tiny mono caps label, used sparingly. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-muted font-mono text-xs tracking-[0.1em] uppercase ${className}`}>
      {children}
    </p>
  );
}
