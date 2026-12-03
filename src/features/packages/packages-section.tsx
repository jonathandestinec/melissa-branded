import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui";
import type { Package } from "@/lib/types";
import { CompareDetails } from "./compare-details";
import { PackageCard } from "./package-card";
import { PackageSwitcher } from "./package-switcher";

/**
 * The one place the packages are explained: three cards on desktop, tabs on phones,
 * and the full comparison folded underneath. Owner: Destine (workstream A).
 */
export function PackagesSection({ packages }: { packages: Package[] }) {
  return (
    <Section
      id="packages"
      label="Packages"
      title="Pick your package"
      intro="Start with the essentials, or go all in. Each one builds on the last."
    >
      <Stagger gap={0.12} className="mt-14 hidden gap-5 lg:grid lg:grid-cols-3">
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
    </Section>
  );
}
