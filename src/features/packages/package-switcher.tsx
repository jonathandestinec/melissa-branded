"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ease } from "@/components/motion";
import type { Package } from "@/lib/types";
import { featuredPackage, PackageCard } from "./package-card";

/** Phones: pick a package from the tabs and see one card at a time. */
export function PackageSwitcher({ packages }: { packages: Package[] }) {
  const [slug, setSlug] = useState(featuredPackage);
  const i = Math.max(
    0,
    packages.findIndex((p) => p.slug === slug),
  );
  const pkg = packages[i];
  if (!pkg) return null;

  return (
    <div>
      <div role="tablist" aria-label="Packages" className="bg-mist rounded-pill flex gap-1 p-1">
        {packages.map((p) => (
          <button
            key={p.slug}
            role="tab"
            aria-selected={p.slug === pkg.slug}
            onClick={() => setSlug(p.slug)}
            className={`rounded-pill relative min-h-11 flex-1 text-sm transition-colors duration-300 ${
              p.slug === pkg.slug ? "font-semibold text-white" : "text-navy"
            }`}
          >
            {p.slug === pkg.slug && (
              <motion.span
                layoutId="package-tab"
                className="rounded-pill bg-navy absolute inset-0"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{p.name}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pkg.slug}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease }}
          >
            <PackageCard pkg={pkg} prev={packages[i - 1]} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
