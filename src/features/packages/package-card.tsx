import { CountUp } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
import type { Package } from "@/lib/types";

/** The package most clients pick: shown as the dark card with the orange button. */
export const featuredPackage = "growth";

/**
 * One package: name, the price it starts from (the lowest it can be done for), what it
 * adds, and one button. Used in the desktop grid and the phone switcher.
 */
export function PackageCard({ pkg, prev }: { pkg: Package; prev?: Package }) {
  const dark = pkg.slug === featuredPackage;
  return (
    <div
      className={`rounded-media flex h-full flex-col p-7 sm:p-8 ${dark ? "bg-navy text-white" : "bg-mist text-navy"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className={`font-sans text-[15px] font-semibold ${dark ? "text-white" : ""}`}>
          {pkg.name}
        </h3>
        {dark && <span className="rounded-pill bg-white/12 px-3 py-1 text-xs">Most picked</span>}
      </div>
      <CountUp
        value={pkg.startingPrice}
        className="font-display mt-5 block text-[44px] leading-none tracking-[-0.02em] tabular-nums sm:text-[48px]"
      />
      <p className={`mt-2 text-sm ${dark ? "text-[#aeb7c8]" : "text-muted"}`}>starts from</p>
      <ul className="mt-7 flex flex-1 flex-col gap-3 text-[15px]">
        {prev && (
          <li className={dark ? "text-[#aeb7c8]" : "text-muted"}>Everything in {prev.name}</li>
        )}
        {pkg.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ButtonLink
        href={`/enquire?package=${pkg.slug}`}
        variant={dark ? "primary" : "soft"}
        className="mt-8 w-full font-semibold"
      >
        Choose {pkg.name}
      </ButtonLink>
    </div>
  );
}
