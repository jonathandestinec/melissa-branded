"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ease } from "@/components/motion";
import { useRef, useState } from "react";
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
 * On phones the row swipes (scroll-snap) and dots show which card is in view.
 * Owner: Destine (workstream A).
 */
export function PackageRow({ packages }: { packages: Package[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = row.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let best = 0;
    cards.forEach((c, i) => {
      if (
        Math.abs(c.offsetLeft - el.offsetLeft - left) <
        Math.abs(cards[best].offsetLeft - el.offsetLeft - left)
      )
        best = i;
    });
    setActive(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 ? cards.length - 1 : best);
  }

  return (
    <>
      <div
        id="packages"
        ref={row}
        onScroll={onScroll}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-mt-24 gap-4 overflow-x-auto pr-4 sm:snap-none sm:gap-6 sm:pr-0"
      >
        {packages.map((pkg, i) => {
          const m = packageMedia[pkg.slug];
          return (
            <motion.div
              key={pkg.slug}
              className="group flex-none snap-start"
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.35 + i * 0.12 }}
            >
              <p className="text-muted mb-3 text-sm">
                <span className="text-navy font-semibold">{pkg.name}</span>
                &nbsp; from {formatNaira(pkg.startingPrice)}
                {m.tag && <>&nbsp; · &nbsp;{m.tag}</>}
              </p>
              <div
                className={`relative h-[260px] overflow-hidden sm:h-[340px] ${shapes[m.shape]} [transform:translateZ(0)]`}
              >
                {/* Photo settles in from a slight zoom, then breathes on hover. */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.18 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.8, ease, delay: 0.35 + i * 0.12 }}
                >
                  <Image
                    src={m.src}
                    alt={m.alt}
                    fill
                    sizes="620px"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    priority
                  />
                </motion.div>
                <div
                  className={`absolute inset-y-0 flex flex-col items-center justify-between pt-[42%] pb-7 ${
                    m.shape === "edge" ? "left-0 w-[300px] sm:w-[380px]" : "inset-x-0"
                  }`}
                >
                  <motion.span
                    className="rounded-pill hidden bg-black/35 px-4 py-2 text-sm whitespace-nowrap text-white backdrop-blur-md sm:block"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 0.9 + i * 0.12 }}
                  >
                    {m.short}
                  </motion.span>
                  <Link
                    href={`/enquire?package=${pkg.slug}`}
                    className="rounded-pill text-navy shadow-pill hover:bg-mist mt-auto bg-white px-5 py-3 text-sm font-medium transition-[transform,background-color] duration-300 hover:-translate-y-0.5 active:scale-95"
                  >
                    Enquire<span className="sr-only"> about {pkg.name}</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-4 flex gap-1.5 sm:hidden" aria-hidden="true">
        {packages.map((p, i) => (
          <span
            key={p.slug}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "bg-navy w-[18px]" : "w-1.5 bg-[#c9c2b4]"}`}
          />
        ))}
      </div>
    </>
  );
}
