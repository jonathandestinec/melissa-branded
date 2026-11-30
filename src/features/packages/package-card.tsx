import { CountUp } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
import type { Package } from "@/lib/types";

/** The package most clients pick: shown on orange with the dark button. */
export const featuredPackage = "growth";

/**
 * One package, kept simple: name, one line, the price it starts from (the lowest it can
 * be done for) and one button. The full list of items lives in the comparison below.
 */
export function PackageCard({ pkg }: { pkg: Package; prev?: Package }) {
  const featured = pkg.slug === featuredPackage;
  return (
    <div
      className={`rounded-media flex h-full flex-col p-8 sm:p-12 ${featured ? "bg-orange text-white" : "bg-mist text-navy"}`}
    >
      <h3
        className={`font-sans text-[22px] font-semibold tracking-tight ${featured ? "text-white" : ""}`}
      >
        {pkg.name}
        {featured && <span className="ml-2.5 text-[13px] font-medium opacity-85">Most chosen</span>}
      </h3>
      <p className={`mt-2.5 ${featured ? "text-white/90" : "text-muted"}`}>{pkg.summary}</p>
      <p className={`mt-10 text-sm sm:mt-12 ${featured ? "text-white/85" : "text-muted"}`}>
        Starts from
      </p>
      <CountUp
        value={pkg.startingPrice}
        className="mt-1 block text-[40px] leading-none font-bold tracking-[-0.03em] tabular-nums sm:text-[44px]"
      />
      <ButtonLink
        href={`/enquire?package=${pkg.slug}`}
        variant={featured ? "dark" : "light"}
        className="mt-10 w-full"
      >
        Choose {pkg.name}
      </ButtonLink>
    </div>
  );
}
