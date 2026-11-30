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
      <Eyebrow className="mb-5">Branding · Printing · Creative studio</Eyebrow>
      <h1 className="max-w-[900px] pr-4 text-[42px] leading-[1.05] sm:text-[68px]">
        See what your brand needs, and what it starts from
      </h1>

      <PackageRow packages={packages} />

      <div className="mt-10 flex flex-col gap-5 pr-4 sm:flex-row sm:items-center sm:justify-between sm:pr-8 lg:pr-16">
        <p className="text-body max-w-[500px] text-[17px] leading-relaxed">
          Three clear branding packages with honest starting prices, and an advisor that matches
          your budget before you enquire.
        </p>
        <ButtonLink href="/#advisor" variant="dark" className="self-start sm:self-auto">
          Find my package
        </ButtonLink>
      </div>
      <ul className="border-line text-muted mt-10 mr-4 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t pt-6 font-mono text-xs tracking-[0.1em] uppercase sm:mr-8 lg:mr-16">
        {services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  );
}
