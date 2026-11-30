import Image from "next/image";
import { Section } from "@/components/ui";
import { packageMedia } from "@/features/packages/media";
import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";
import { PackageSwitcher } from "./package-switcher";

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
      <div className="mt-8 lg:hidden">
        <PackageSwitcher packages={packages} />
      </div>

      <div className="bg-mist rounded-media mt-12 hidden overflow-x-auto px-8 pt-2 pb-6 lg:block">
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
              <tr key={row.item} className="border-line/60 border-t">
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
      </div>
    </Section>
  );
}

/** Cube-style overlapping price cards, stepping down and right. Desktop only. */
function PriceCards({ packages }: { packages: Package[] }) {
  return (
    <div
      aria-hidden="true"
      className="bg-mist rounded-media relative hidden h-[380px] w-[700px] flex-none overflow-hidden lg:block"
    >
      {packages.map((p, i) => (
        <div
          key={p.slug}
          className="absolute w-[250px] rounded-[22px] border border-white bg-white/80 px-5 py-[18px] backdrop-blur-lg"
          style={{
            left: 40 + i * 190,
            top: 44 + i * 52,
            boxShadow: `0 ${10 + i * 4}px ${30 + i * 7}px rgb(22 33 58 / ${0.06 + i * 0.02})`,
          }}
        >
          <div className="text-muted flex justify-between text-[15px]">
            <span>{p.name}</span>
            <span>All info</span>
          </div>
          <p className="mt-1.5 text-[26px] font-medium tracking-tight">
            {formatNaira(p.startingPrice)}
          </p>
          <Image
            src={packageMedia[p.slug].src}
            alt=""
            width={250}
            height={120}
            className="mt-4 h-[120px] w-full rounded-[14px] object-cover"
          />
        </div>
      ))}
      <span className="text-muted absolute bottom-6 left-10 font-mono text-[11px] tracking-[0.1em] uppercase">
        Starting prices
      </span>
    </div>
  );
}
