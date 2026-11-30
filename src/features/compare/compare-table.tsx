import { Reveal } from "@/components/motion";
import { Section } from "@/components/ui";
import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";
import { PackageSwitcher } from "./package-switcher";
import { PriceCards } from "./price-cards";

// Owner: Destine (workstream A). Desktop: Cube-style price cards + full table.
// Phones: a package switcher with one card at a time.
export function CompareTable({ packages }: { packages: Package[] }) {
  // Each tier includes everything below it, so a deliverable from tier N is in every tier >= N.
  const rows = packages.flatMap((pkg) =>
    pkg.includes.map((item) => ({ item, from: pkg.sortOrder })),
  );
  const highlight = "growth";

  return (
    <Section
      id="compare"
      title="Compare every package"
      intro="Each package includes everything in the one before it. Prices are where each one starts."
      aside={<PriceCards packages={packages} />}
    >
      <Reveal className="mt-8 lg:hidden">
        <PackageSwitcher packages={packages} />
      </Reveal>

      <Reveal className="bg-mist rounded-media mt-12 hidden overflow-x-auto px-8 pt-2 pb-6 lg:block">
        <table className="w-full min-w-[640px] border-collapse text-base">
          <thead>
            <tr>
              <th className="text-muted py-6 text-left text-sm font-medium">What you get</th>
              {packages.map((p) => (
                <th
                  key={p.slug}
                  className={`w-[18%] py-6 text-center font-semibold ${p.slug === highlight ? "rounded-t-2xl bg-white" : ""}`}
                >
                  {p.name}
                  <span className="text-muted mt-1 block text-[13px] font-normal">
                    from {formatNaira(p.startingPrice)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.item}
                className="border-line/60 border-t transition-colors duration-300 hover:bg-white/60"
              >
                <td className="py-[18px]">{row.item}</td>
                {packages.map((p) => (
                  <td
                    key={p.slug}
                    className={`text-center ${p.slug === highlight ? "bg-white" : ""} ${
                      p.slug === highlight && i === rows.length - 1 ? "rounded-b-2xl" : ""
                    }`}
                  >
                    {p.sortOrder >= row.from ? (
                      <span className="text-blue" aria-label="included">
                        ●
                      </span>
                    ) : (
                      <span className="text-line" aria-label="not included">
                        –
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
