import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui";
import type { Package } from "@/lib/types";
import { CompareDetails } from "./compare-details";
import { PackageCard } from "./package-card";
import { PackageSwitcher } from "./package-switcher";

/**
 * The one place the packages are explained: three simple cards on desktop, tabs on
 * phones, the full comparison folded underneath, and a link to the advisor. Owner: Destine (workstream A).
 */
export function PackagesSection({ packages }: { packages: Package[] }) {
  return (
    <Section id="packages" center title="Pick your package" intro="Each one builds on the last.">
      <Stagger gap={0.12} className="mt-16 hidden gap-4 lg:grid lg:grid-cols-3">
        {packages.map((pkg, i) => (
          <StaggerItem key={pkg.slug}>
            <PackageCard pkg={pkg} prev={packages[i - 1]} />
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="mt-8 lg:hidden">
        <PackageSwitcher packages={packages} />
      </Reveal>
      <Reveal>
        <CompareDetails packages={packages} />
      </Reveal>
      <Reveal className="mt-6 text-center">
        <a
          href="#advisor"
          className="hover:text-blue text-[15px] font-medium underline decoration-1 underline-offset-4"
        >
          Not sure? We&rsquo;ll suggest one
        </a>
      </Reveal>
    </Section>
  );
}
