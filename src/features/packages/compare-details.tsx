import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";

/** Every deliverable side by side, folded away under the packages book until asked for. */
export function CompareDetails({ packages }: { packages: Package[] }) {
  // Each tier includes everything below it, so an item from tier N is in every tier >= N.
  const rows = packages.flatMap((pkg) =>
    pkg.includes.map((item) => ({ item, from: pkg.sortOrder })),
  );

  return (
    <details className="group bg-cream mx-auto mt-10 w-full max-w-[720px] rounded-[22px] px-4 py-5 text-[#3a3a32] shadow-[0_20px_50px_rgb(0_0_0/.3)] sm:px-8">
      <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 px-2 text-[15px] font-semibold sm:px-0 [&::-webkit-details-marker]:hidden">
        Compare every item side by side
        <span
          aria-hidden="true"
          className="flex size-[30px] flex-none items-center justify-center rounded-full bg-[#e4e2dc] transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="mt-4 overflow-x-auto sm:-mx-2">
        <table className="w-full border-collapse text-[13px] sm:text-[15px]">
          <thead>
            <tr>
              <th className="py-3 pl-2 text-left font-mono text-[12px] font-normal tracking-[0.12em] text-[#8a877c] uppercase">
                What you get
              </th>
              {packages.map((p) => (
                <th
                  key={p.slug}
                  className="w-[19%] px-1 py-3 text-center text-[12px] font-semibold sm:w-[20%] sm:text-[15px]"
                >
                  {p.name}
                  <span className="mt-1 block text-[10px] font-normal text-[#8a877c] sm:text-[12px]">
                    <span className="hidden sm:inline">from </span>
                    {formatNaira(p.startingPrice)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-t border-[#3a3a32]/12">
                <td className="py-3 pr-2 pl-2">{row.item}</td>
                {packages.map((p) => (
                  <td key={p.slug} className="text-center">
                    {p.sortOrder >= row.from ? (
                      <span className="text-[#ef6c1a]" aria-label="included">
                        ●
                      </span>
                    ) : (
                      <span className="text-[#3a3a32]/30" aria-label="not included">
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
