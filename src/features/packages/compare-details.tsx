import { formatNaira } from "@/lib/format";
import type { Package, PackageSlug } from "@/lib/types";

/** Same colours as the tabs on the packages book. */
const TAB: Record<PackageSlug, string> = {
  starter: "#d9f45c",
  growth: "#b9a6f5",
  premium: "#f6a6d6",
};

function Star({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 0l2.2 6.7L21 3.5l-3.2 6.8L24 12l-6.2 1.7L21 20.5l-6.8-3.2L12 24l-2.2-6.7L3 20.5l3.2-6.8L0 12l6.2-1.7L3 3.5l6.8 3.2z"
        fill={color}
      />
    </svg>
  );
}

/** Every deliverable side by side: which package each one comes in. */
export function CompareDetails({ packages }: { packages: Package[] }) {
  // Each tier includes everything below it, so an item from tier N is in every tier >= N.
  const rows = packages.flatMap((pkg) =>
    pkg.includes.map((item) => ({ item, from: pkg.sortOrder })),
  );

  return (
    <div className="mx-auto mt-12 w-full max-w-[880px] rounded-[22px] bg-[#0b0b0a] px-5 pt-10 pb-10 text-white shadow-[0_30px_70px_rgb(0_0_0/.45)] sm:px-12 sm:pt-14 sm:pb-12">
      <div>
        <Star color="#7ee0b0" className="ml-[120px] size-11 sm:ml-[190px] sm:size-14" />
        <h3 className="-mt-1 text-[30px] leading-[1.05] font-bold! tracking-[-0.03em]! text-white sm:text-[44px]">
          Compare every
          <br />
          package:
        </h3>
      </div>

      <div className="mt-9 overflow-x-auto sm:mt-12">
        <table className="w-full border-collapse text-[13px] sm:text-[17px]">
          <thead>
            <tr>
              <th className="sr-only">What you get</th>
              {packages.map((p) => (
                <th key={p.slug} className="w-[19%] px-1 pb-5 align-bottom sm:w-[17%]">
                  <span className="flex flex-col items-center gap-1.5">
                    <Star color={TAB[p.slug] ?? "#d9f45c"} className="size-4 sm:size-5" />
                    <span className="text-[12px] font-semibold sm:text-[15px]">{p.name}</span>
                    <span className="font-mono text-[10px] font-normal text-white/55 sm:text-[12px]">
                      {formatNaira(p.startingPrice)}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-t border-white/10">
                <td className="py-3 pr-2 sm:py-4">
                  <span className="flex items-start gap-3 sm:gap-6">
                    <span
                      aria-hidden="true"
                      className="text-[16px] leading-[1.15] sm:text-[22px] sm:leading-[1.1]"
                    >
                      →
                    </span>
                    {row.item}
                  </span>
                </td>
                {packages.map((p) => (
                  <td key={p.slug} className="text-center">
                    {p.sortOrder >= row.from ? (
                      <Star
                        color={TAB[p.slug] ?? "#d9f45c"}
                        className="inline-block size-3 sm:size-3.5"
                      />
                    ) : (
                      <span className="text-white/25">–</span>
                    )}
                    <span className="sr-only">
                      {p.sortOrder >= row.from ? "included" : "not included"}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-10 max-w-[560px] text-[15px] leading-[1.45] underline decoration-1 underline-offset-[5px] sm:mt-14 sm:text-[20px]">
        Each package includes everything in the one before it. Prices are where each package starts;
        Melissa confirms your final quote after you enquire.
      </p>
    </div>
  );
}
