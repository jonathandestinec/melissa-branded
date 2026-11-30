import type { ReactNode } from "react";
import { Container } from "./container";

type Props = {
  /** Anchor for the nav, e.g. "packages" -> /#packages */
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "paper" | "mist" | "navy";
  children: ReactNode;
};

const tones = {
  paper: "bg-paper",
  mist: "bg-mist",
  navy: "bg-navy text-white [&_h2]:text-white",
};

/** Every homepage block is a Section, so spacing and headings stay consistent. */
export function Section({ id, eyebrow, title, intro, tone = "paper", children }: Props) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-24 ${tones[tone]}`}>
      <Container>
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="text-orange mb-2 text-sm font-semibold tracking-wide uppercase">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>}
            {intro && <p className="text-muted mt-4 text-lg">{intro}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
