import { Section } from "@/components/ui";
import { startsFrom } from "@/lib/format";
import type { Package } from "@/lib/types";

// Owner: workstream A (packages + comparison). See src/features/packages/README.md.
export function CompareTable({ packages }: { packages: Package[] }) {
  // Each tier includes everything below it, so a deliverable from tier N is in every tier >= N.
  const rows = packages.flatMap((pkg) =>
    pkg.includes.map((item) => ({ item, from: pkg.sortOrder })),
  );

  return (
    <Section id="compare" tone="mist" eyebrow="Compare" title="What's in each package">
      <div className="rounded-card border-line bg-paper overflow-x-auto border">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>
              <th className="p-4 font-semibold">Deliverable</th>
              {packages.map((p) => (
                <th key={p.slug} className="p-4 text-center font-semibold">
                  {p.name}
                  <span className="block text-xs font-normal text-white/70">
                    {startsFrom(p.startingPrice)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-line border-t">
                <td className="p-4">{row.item}</td>
                {packages.map((p) => (
                  <td key={p.slug} className="p-4 text-center">
                    {p.sortOrder >= row.from ? (
                      <span aria-label="included">✓</span>
                    ) : (
                      <span aria-label="not included" className="text-muted">
                        —
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
