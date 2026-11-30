import Image from "next/image";
import Link from "next/link";
import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";
import { packageMedia } from "./media";

const shapes = {
  circle: "w-[260px] sm:w-[340px] rounded-full",
  square: "w-[300px] sm:w-[420px] rounded-media",
  edge: "w-[320px] sm:w-[620px] rounded-l-media",
};

/**
 * The Retell row: one photo card per package (circle, rounded square, card running off
 * the right edge). Label above, glass pill for what it includes, white Enquire pill.
 * Owner: Destine (workstream A).
 */
export function PackageRow({ packages }: { packages: Package[] }) {
  return (
    <div id="packages" className="no-scrollbar mt-14 flex scroll-mt-24 gap-6 overflow-x-auto">
      {packages.map((pkg) => {
        const m = packageMedia[pkg.slug];
        return (
          <div key={pkg.slug} className="flex-none">
            <p className="text-muted mb-3 text-sm">
              <span className="text-navy font-semibold">{pkg.name}</span>
              &nbsp; from {formatNaira(pkg.startingPrice)}
              {m.tag && <>&nbsp; · &nbsp;{m.tag}</>}
            </p>
            <div className={`relative h-[260px] overflow-hidden sm:h-[340px] ${shapes[m.shape]}`}>
              <Image src={m.src} alt={m.alt} fill sizes="620px" className="object-cover" priority />
              <div
                className={`absolute inset-y-0 flex flex-col items-center justify-between pt-[42%] pb-7 ${
                  m.shape === "edge" ? "left-0 w-[300px] sm:w-[380px]" : "inset-x-0"
                }`}
              >
                <span className="rounded-pill hidden bg-black/35 px-4 py-2 text-sm whitespace-nowrap text-white backdrop-blur-md sm:block">
                  {m.short}
                </span>
                <Link
                  href={`/enquire?package=${pkg.slug}`}
                  className="rounded-pill text-navy shadow-pill hover:bg-mist mt-auto bg-white px-5 py-3 text-sm font-medium"
                >
                  Enquire<span className="sr-only"> about {pkg.name}</span>
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
