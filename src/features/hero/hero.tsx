import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, Label } from "@/components/ui";
import { PackageRow } from "@/features/packages/package-row";
import type { Package } from "@/lib/types";

/** What Melissa makes, each with a small line icon drawn on a 16px grid. */
const services: { label: string; icon: ReactNode }[] = [
  {
    label: "Logos",
    icon: (
      <>
        <circle cx="8" cy="8" r="5.5" />
        <circle cx="8" cy="8" r="1.6" />
      </>
    ),
  },
  {
    label: "Brand guides",
    icon: (
      <>
        <path d="M3 3.5h6.5A3 3 0 0 1 12.5 6.5v7H6A3 3 0 0 1 3 10.5z" />
        <path d="M6 6.5h4" />
      </>
    ),
  },
  {
    label: "Business cards",
    icon: (
      <>
        <rect x="2" y="4" width="12" height="8" rx="1.5" />
        <path d="M4.5 9.5h4" />
      </>
    ),
  },
  {
    label: "Flyers",
    icon: (
      <>
        <path d="M4 2h5.5L12 4.5V14H4z" />
        <path d="M6 8h4M6 10.5h4" />
      </>
    ),
  },
  {
    label: "Social media kits",
    icon: (
      <>
        <rect x="4.5" y="1.5" width="7" height="13" rx="1.8" />
        <path d="M7 12.2h2" />
      </>
    ),
  },
  {
    label: "Signage",
    icon: (
      <>
        <rect x="2.5" y="3" width="11" height="5.5" rx="1" />
        <path d="M8 8.5V14" />
      </>
    ),
  },
  {
    label: "Packaging",
    icon: (
      <>
        <path d="M2.5 5 8 2.5 13.5 5v6L8 13.5 2.5 11z" />
        <path d="M2.5 5 8 7.5 13.5 5M8 7.5v6" />
      </>
    ),
  },
  {
    label: "Printing",
    icon: (
      <>
        <path d="M4.5 6V2.5h7V6" />
        <rect x="2.5" y="6" width="11" height="5" rx="1" />
        <path d="M5 9.5h6V14H5z" />
      </>
    ),
  },
];

/**
 * The hero introduces, it doesn't explain: a label, a short two-beat headline, one line,
 * one button, then the packages as photo cards. The Packages section does the explaining.
 */
export function Hero({ packages }: { packages: Package[] }) {
  return (
    <>
      <section
        id="top"
        className="bg-teal relative flex min-h-[640px] flex-col overflow-hidden text-white lg:min-h-[86vh] lg:flex-row"
      >
        <div className="relative z-10 flex flex-1 flex-col justify-end px-4 pt-32 pb-10 sm:px-8 lg:px-16 lg:pb-16">
          <Reveal y={12}>
            <Label className="text-white/60">Branding · Printing · Creative solutions</Label>
          </Reveal>
          <SplitHeading
            as="h1"
            onLoad
            delay={0.1}
            text="Your business,"
            muted="beautifully branded."
            className="mt-5 max-w-[640px] text-[44px] leading-[1.02] tracking-[-0.03em] text-white sm:text-[80px] [&_.text-muted]:text-white/55"
          />
          <Reveal delay={0.3} className="mt-6 flex flex-col gap-6">
            <p className="max-w-[40ch] text-[17px] leading-normal text-white/80">
              Logos, print and social designs that make customers trust you on sight.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/#packages" variant="light">
                See the packages
              </ButtonLink>
              <ButtonLink href="/enquire">Enquire</ButtonLink>
            </div>
          </Reveal>
        </div>
        <div className="relative h-[420px] lg:h-auto lg:w-[48%] lg:flex-none">
          <Image
            src="/work/framed-art.jpg"
            alt="A large framed print by Melissa Branded, held up on a balcony"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
          <div className="from-teal absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-24 lg:bg-gradient-to-r" />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 hidden justify-between px-16 pb-6 font-mono text-[11px] tracking-[0.12em] text-white/50 uppercase lg:flex">
          <span>01 Packages · 02 Our work · 03 How it works</span>
          <span>Scroll ↓</span>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] pt-16 pl-4 sm:pt-24 sm:pl-8 lg:pl-16">
        <Label>Starting prices</Label>
        <PackageRow packages={packages} />

        <div className="border-stock mt-12 mr-4 flex flex-col gap-4 border-t pt-7 sm:mr-8 lg:mr-16 lg:flex-row lg:items-center lg:gap-7">
          <p className="text-muted text-sm whitespace-nowrap">What Melissa makes</p>
          <Stagger as="ul" gap={0.05} className="flex flex-wrap gap-2">
            {services.map((s) => (
              <StaggerItem
                as="li"
                key={s.label}
                className="bg-mist rounded-pill text-navy flex items-center gap-2 py-2 pr-3.5 pl-2.5 text-[13px] sm:py-2.5 sm:pr-4 sm:pl-3 sm:text-sm"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-blue flex-none"
                >
                  {s.icon}
                </svg>
                {s.label}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
