import Image from "next/image";
import { CountUp, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, Section } from "@/components/ui";
import type { Package } from "@/lib/types";
import { packageMedia } from "./media";

/** The package most clients pick: shown as the dark, featured card. */
const featured = "growth";

/**
 * The packages, side by side, right after the hero: photo, name, the price it starts
 * from (the lowest it can be), and everything it includes. Each tier includes the one
 * before it. Owner: Destine (workstream A).
 */
export function PackagesSection({ packages }: { packages: Package[] }) {
  return (
    <Section
      id="packages"
      title="Pick your package"
      intro="Each package includes everything in the one before it. The price shown is where it starts: the lowest that package can be done for."
    >
      <Stagger gap={0.12} className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-6">
        {packages.map((pkg, i) => {
          const m = packageMedia[pkg.slug];
          const isFeatured = pkg.slug === featured;
          const prev = packages[i - 1];
          return (
            <StaggerItem
              key={pkg.slug}
              className={`group rounded-media flex flex-col p-3 transition-shadow duration-500 hover:shadow-[0_24px_60px_rgb(22_33_58/0.12)] ${
                isFeatured ? "bg-navy text-white" : "bg-mist text-navy"
              }`}
            >
              <div className="relative h-44 [transform:translateZ(0)] overflow-hidden rounded-[20px] sm:h-52">
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                {m.tag && (
                  <span className="rounded-pill text-navy absolute top-3 left-3 bg-white/90 px-3 py-1.5 text-[13px] font-medium backdrop-blur">
                    {m.tag[0].toUpperCase() + m.tag.slice(1)}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col px-3 pt-6 pb-3 sm:px-5">
                <h3 className={`font-sans text-lg font-semibold ${isFeatured ? "text-white" : ""}`}>
                  {pkg.name}
                </h3>
                <p className={`mt-1 text-[15px] ${isFeatured ? "text-white/70" : "text-body"}`}>
                  {pkg.summary}
                </p>

                <p
                  className={`mt-6 font-mono text-[11px] tracking-[0.1em] uppercase ${isFeatured ? "text-white/60" : "text-muted"}`}
                >
                  Starts from
                </p>
                <CountUp
                  value={pkg.startingPrice}
                  className="font-display mt-1 block text-[40px] leading-none tracking-tight tabular-nums"
                />

                <div
                  className={`mt-6 border-t pt-5 ${isFeatured ? "border-white/15" : "border-line"}`}
                >
                  {prev && (
                    <p className="mb-3 text-sm font-semibold">Everything in {prev.name}, plus:</p>
                  )}
                  <ul className="flex flex-col gap-2.5 text-[15px]">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 size-1.5 flex-none rounded-full ${isFeatured ? "bg-orange" : "bg-blue"}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <ButtonLink
                  href={`/enquire?package=${pkg.slug}`}
                  variant={isFeatured ? "primary" : "dark"}
                  className="mt-8 w-full lg:mt-auto"
                >
                  Enquire about {pkg.name}
                </ButtonLink>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
