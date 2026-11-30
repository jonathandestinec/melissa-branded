import { ButtonLink, Card, Section } from "@/components/ui";
import { startsFrom } from "@/lib/format";
import type { Package } from "@/lib/types";

// Owner: workstream A (packages + comparison). See README.md in this folder.
export function PackagesSection({ packages }: { packages: Package[] }) {
  return (
    <Section
      id="packages"
      eyebrow="Packages"
      title="Pick the level your brand needs"
      intro="Each package includes everything in the one before it. Prices are starting points; your final quote depends on your project."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {packages.map((pkg, i) => (
          <Card key={pkg.slug} highlight={pkg.slug === "growth"}>
            <h3 className="text-xl font-bold">{pkg.name}</h3>
            <p className="text-muted mt-1">{pkg.summary}</p>
            <p className="text-navy mt-4 text-2xl font-extrabold">
              {startsFrom(pkg.startingPrice)}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {i > 0 && (
                <li className="font-semibold">Everything in {packages[i - 1].name}, plus:</li>
              )}
              {pkg.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <ButtonLink href={`/enquire?package=${pkg.slug}`} className="mt-6 w-full">
              Enquire about {pkg.name}
            </ButtonLink>
          </Card>
        ))}
      </div>
    </Section>
  );
}
