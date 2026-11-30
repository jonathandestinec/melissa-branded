"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ease } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";

/** Phone view of the comparison: pick a package, see what it adds. */
export function PackageSwitcher({ packages }: { packages: Package[] }) {
  const [slug, setSlug] = useState(packages[1]?.slug ?? packages[0]?.slug);
  const i = packages.findIndex((p) => p.slug === slug);
  const pkg = packages[i];
  if (!pkg) return null;

  return (
    <div>
      <div role="tablist" aria-label="Packages" className="bg-stock rounded-pill flex gap-1.5 p-1">
        {packages.map((p) => (
          <button
            key={p.slug}
            role="tab"
            aria-selected={p.slug === slug}
            onClick={() => setSlug(p.slug)}
            className={`rounded-pill relative min-h-11 flex-1 text-sm transition-[font-weight] ${p.slug === slug ? "font-semibold" : ""}`}
          >
            {p.slug === slug && (
              <motion.span
                layoutId="switcher-pill"
                className="rounded-pill absolute inset-0 bg-white shadow-[0_2px_10px_rgb(22_33_58/0.08)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{p.name}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="bg-mist mt-3.5 overflow-hidden rounded-3xl p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pkg.slug}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease }}
          >
            <p className="text-muted text-sm">{pkg.name}</p>
            <p className="font-display mt-1.5 text-3xl tracking-tight">
              from {formatNaira(pkg.startingPrice)}
            </p>
            {i > 0 && (
              <p className="mt-5 text-sm font-semibold">
                Everything in {packages[i - 1].name}, plus:
              </p>
            )}
            <ul className="mt-2.5 flex flex-col gap-2.5 text-[15px]">
              {pkg.includes.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-blue" aria-hidden="true">
                    ●
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href={`/enquire?package=${pkg.slug}`} className="mt-6 w-full">
              Enquire about {pkg.name}
            </ButtonLink>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
