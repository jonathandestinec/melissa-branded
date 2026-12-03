"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/motion";
import { openAdvisor } from "@/features/advisor/open-advisor";
import { startsFrom } from "@/lib/format";
import { CompareDetails } from "./compare-details";
import type { Package, PackageSlug } from "@/lib/types";

/** The headline on each page of the book, with the word the highlighter marks. */
const PAGES: Record<PackageSlug, { lead: string; mark: string; tab: string }> = {
  starter: { lead: "Look like a real business from", mark: "day one", tab: "#d9f45c" },
  growth: { lead: "Look the same", mark: "everywhere", tab: "#b9a6f5" },
  premium: { lead: "A full identity, ready for", mark: "launch", tab: "#f6a6d6" },
};

/**
 * Packages as a small book on a cafe table: coloured arrow tabs stick out of the side
 * (above the book on phones), and picking one turns to that package's page with its
 * starting price and what it includes. Prices come live from the dashboard.
 */
export function PackagesSection({ packages }: { packages: Package[] }) {
  const sorted = [...packages].sort((a, b) => a.sortOrder - b.sortOrder);
  const [pick, setPick] = useState(Math.min(1, sorted.length - 1));
  const pkg = sorted[pick];
  if (!pkg) return null;
  const page = PAGES[pkg.slug] ?? { lead: pkg.summary, mark: "", tab: "#d9f45c" };
  const lower = sorted[pick - 1];

  const tabs = sorted.map((p, i) => ({ p, i, color: PAGES[p.slug]?.tab ?? "#d9f45c" }));

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative isolate scroll-mt-16 overflow-clip px-4 pt-16 pb-14 sm:px-10 sm:pt-20 lg:min-h-[1000px] lg:pt-[120px]"
    >
      <Image
        src="/photos/cafe.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_45%] blur-[1.5px] brightness-[.62] saturate-[.85]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_50%_50%,rgb(10_8_6/.18),rgb(10_8_6/.62))]"
      />

      <p className="font-mono text-[12px] tracking-[0.14em] text-white/75 uppercase sm:absolute sm:top-12 sm:left-14 sm:text-[14px]">
        Packages
      </p>
      <h2 id="packages-title" className="sr-only">
        Packages and starting prices
      </h2>

      <Reveal className="relative mx-auto mt-6 w-full max-w-[540px] sm:mt-10 lg:mt-0">
        {/* Phones and tablets: the tabs sit above the book. */}
        <div role="tablist" aria-label="Packages" className="mb-3 flex gap-2 lg:hidden">
          {tabs.map(({ p, i, color }) => (
            <button
              key={p.slug}
              role="tab"
              type="button"
              aria-selected={i === pick}
              onClick={() => setPick(i)}
              className={`font-display h-11 flex-1 pr-3 pl-3 text-left text-[13px] tracking-[0.04em] text-[#2c2b25] uppercase transition-[transform,filter] duration-400 sm:text-[15px] ${
                i === pick ? "-translate-y-1 drop-shadow-[0_6px_10px_rgb(0_0_0/.25)]" : "opacity-85"
              }`}
              style={{
                background: color,
                clipPath: "polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%)",
              }}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="relative">
          {/* Back pages of the book. */}
          <div
            aria-hidden="true"
            className="absolute top-2.5 left-3 h-full w-full rounded-[22px] bg-[#e4e2dc]"
          />

          {/* Desktop: the tabs stick out of the right edge. */}
          <div role="tablist" aria-label="Packages" className="hidden lg:block">
            {tabs.map(({ p, i, color }) => (
              <button
                key={p.slug}
                role="tab"
                type="button"
                aria-selected={i === pick}
                onClick={() => setPick(i)}
                className={`font-display absolute h-[46px] w-[150px] pl-[30px] text-left text-[14px] tracking-[0.04em] text-[#2c2b25] uppercase transition-[right,filter] duration-450 ease-[cubic-bezier(.2,.8,.2,1)] ${
                  i === pick
                    ? "-right-[142px] drop-shadow-[0_6px_10px_rgb(0_0_0/.25)]"
                    : "-right-[126px] hover:-right-[134px]"
                }`}
                style={{
                  top: `${13 + i * 31}%`,
                  background: color,
                  clipPath: "polygon(0 0, 78% 0, 100% 50%, 78% 100%, 0 100%)",
                }}
              >
                {p.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={pkg.slug}
              role="tabpanel"
              aria-label={pkg.name}
              initial={{ rotateY: -70, opacity: 0.2 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 12, opacity: 0, transition: { duration: 0.18 } }}
              transition={{ duration: 0.75, ease: [0.3, 0.7, 0.2, 1] }}
              style={{ transformPerspective: 1800, transformOrigin: "left center" }}
              className="bg-cream relative flex min-h-[560px] flex-col rounded-[22px] px-7 pt-12 pb-8 text-[#3a3a32] shadow-[0_30px_70px_rgb(0_0_0/.35)] sm:min-h-[640px] sm:px-12 sm:pt-16 sm:pb-12 lg:h-[680px] lg:px-16 lg:pt-[76px] lg:pb-16"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 1c.9 6.2 4.8 10.1 11 11-6.2.9-10.1 4.8-11 11-.9-6.2-4.8-10.1-11-11 6.2-.9 10.1-4.8 11-11z"
                  fill="#8e9a86"
                />
              </svg>
              <p className="mt-7 font-mono text-[12px] tracking-[0.14em] text-[#8a877c] uppercase sm:text-[13px]">
                {pkg.name} · {startsFrom(pkg.startingPrice)}
              </p>
              <h3 className="mt-4 text-[40px] leading-[1.06] font-medium! tracking-[-0.035em]! text-[#3a3a32] sm:text-[52px] lg:text-[58px]">
                {page.lead}{" "}
                {page.mark && (
                  <span
                    className="bg-no-repeat"
                    style={{
                      backgroundImage: `linear-gradient(${page.tab}, ${page.tab})`,
                      backgroundSize: "100% 44%",
                      backgroundPosition: "0 88%",
                    }}
                  >
                    {page.mark}
                  </span>
                )}
              </h3>
              <div className="min-h-8 flex-1" />
              {lower && (
                <p className="mb-2 text-[13px] text-[#8a877c]">Everything in {lower.name}, plus:</p>
              )}
              <ul className="text-[14px] leading-[1.55] font-semibold tracking-[0.11em] uppercase sm:text-[16px] lg:text-[17px]">
                {pkg.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-7">
                <button
                  type="button"
                  onClick={openAdvisor}
                  className="self-start border-b border-[#3a3a32]/35 pb-0.5 text-sm font-semibold transition-colors hover:text-[#ef6c1a]"
                >
                  Not sure? Ask the advisor
                </button>
                <Link
                  href={`/enquire?package=${pkg.slug}`}
                  className="self-start border-b border-[#3a3a32]/35 pb-0.5 text-sm font-semibold transition-colors hover:text-[#ef6c1a]"
                >
                  Enquire about {pkg.name}
                </Link>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </Reveal>

      <CompareDetails packages={sorted} />

      <div className="mt-14 text-center sm:mt-16 lg:mt-20">
        <p className="font-display text-[32px] leading-none tracking-[-0.01em] sm:text-[40px]">
          melissa<span className="italic">branded</span>
        </p>
        <p className="mt-2 text-[11px] tracking-[0.32em]">STUDIO</p>
      </div>
    </section>
  );
}
