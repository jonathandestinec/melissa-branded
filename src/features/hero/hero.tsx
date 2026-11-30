import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { PackageRow } from "@/features/packages/package-row";
import type { Package } from "@/lib/types";

const services = [
  "Logos",
  "Brand guides",
  "Business cards",
  "Flyers",
  "Social kits",
  "Signage",
  "Packaging",
  "Printing",
];

/** Retell-style hero: serif headline, the packages as photo cards, one line, one dark pill. */
export function Hero({ packages }: { packages: Package[] }) {
  return (
    <section id="top" className="mx-auto max-w-[1440px] pt-12 pl-4 sm:pt-[72px] sm:pl-8 lg:pl-16">
      <Reveal y={12}>
        <Eyebrow className="mb-5">Branding · Printing · Creative studio</Eyebrow>
      </Reveal>
      <SplitHeading
        as="h1"
        onLoad
        delay={0.1}
        text="See what your brand needs, and what it starts from"
        className="max-w-[900px] pr-4 text-[42px] leading-[1.05] sm:text-[68px]"
      />

      <PackageRow packages={packages} />

      <Reveal className="mt-10 flex flex-col gap-5 pr-4 sm:flex-row sm:items-center sm:justify-between sm:pr-8 lg:pr-16">
        <p className="text-body max-w-[500px] text-[17px] leading-relaxed">
          Three clear branding packages with honest starting prices, and an advisor that matches
          your budget before you enquire.
        </p>
        <ButtonLink href="/#advisor" variant="dark" className="self-start sm:self-auto">
          Find my package
        </ButtonLink>
      </Reveal>
      <Stagger
        as="ul"
        gap={0.05}
        className="border-line text-muted mt-10 mr-4 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t pt-6 font-mono text-xs tracking-[0.1em] uppercase sm:mr-8 lg:mr-16"
      >
        {services.map((s) => (
          <StaggerItem as="li" key={s}>
            {s}
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
