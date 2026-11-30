import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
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

/**
 * The hero introduces, it doesn't explain: a label, a short two-beat headline, one line,
 * one button, then the packages as photo cards. The Packages section does the explaining.
 */
export function Hero({ packages }: { packages: Package[] }) {
  return (
    <section id="top" className="mx-auto max-w-[1440px] pt-10 pl-4 sm:pt-[88px] sm:pl-8 lg:pl-16">
      <Reveal y={12}>
        <span className="bg-mist rounded-pill text-body inline-block px-3.5 py-1.5 text-[13px]">
          Branding and printing studio
        </span>
      </Reveal>
      <SplitHeading
        as="h1"
        onLoad
        delay={0.1}
        text="Your brand,"
        muted="clearly priced."
        className="mt-5 max-w-[600px] pr-4 text-[48px] leading-[1.02] tracking-[-0.025em] sm:text-[76px]"
      />
      <Reveal
        delay={0.3}
        className="mt-6 flex flex-col gap-5 pr-4 sm:flex-row sm:items-center sm:gap-7"
      >
        <p className="text-body max-w-[40ch] text-[17px] leading-normal">
          Three packages. Each price is the lowest it starts from.
        </p>
        <ButtonLink href="/#packages" variant="dark" className="self-start sm:self-auto">
          See the packages
        </ButtonLink>
      </Reveal>

      <PackageRow packages={packages} />

      <Stagger
        as="ul"
        gap={0.05}
        className="border-line text-muted mt-12 mr-4 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t pt-6 font-mono text-xs tracking-[0.1em] uppercase sm:mr-8 lg:mr-16"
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
