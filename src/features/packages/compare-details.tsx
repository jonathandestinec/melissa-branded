import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";
import { featuredPackage } from "./package-card";

/** The full side-by-side table, folded away under the package cards until asked for. */
export function CompareDetails({ packages }: { packages: Package[] }) {
  // Each tier includes everything below it, so an item from tier N is in every tier >= N.
  const rows = packages.flatMap((pkg) =>
    pkg.includes.map((item) => ({ item, from: pkg.sortOrder })),
  );

  return (
    <details className="group border-stock mt-5 rounded-[20px] border bg-white px-6 py-[18px]">
      <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
        Compare every item side by side
        <span
          aria-hidden="true"
          className="bg-mist flex size-[30px] flex-none items-center justify-center rounded-full transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="-mx-2 mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-[15px]">
          <thead>
            <tr>
              <th className="text-muted py-4 pl-2 text-left text-sm font-medium">What you get</th>
              {packages.map((p) => (
                <th
                  key={p.slug}
                  className={`w-[20%] py-4 text-center font-semibold ${p.slug === featuredPackage ? "bg-mist rounded-t-2xl" : ""}`}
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
              <tr key={row.item} className="border-stock border-t">
                <td className="py-4 pl-2">{row.item}</td>
                {packages.map((p) => (
                  <td
                    key={p.slug}
                    className={`text-center ${p.slug === featuredPackage ? "bg-mist" : ""} ${
                      p.slug === featuredPackage && i === rows.length - 1 ? "rounded-b-2xl" : ""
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
    </details>
  );
}
