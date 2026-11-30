"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CountUp, ease } from "@/components/motion";
import { packageMedia } from "@/features/packages/media";
import type { Package } from "@/lib/types";

/**
 * Cube-style overlapping price cards, stepping down and right. Desktop only.
 * They deal in one by one as the section scrolls into view, prices count up,
 * and each card lifts toward you on hover.
 */
export function PriceCards({ packages }: { packages: Package[] }) {
  return (
    <motion.div
      aria-hidden="true"
      className="bg-mist rounded-media relative hidden h-[380px] w-[700px] flex-none overflow-hidden lg:block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
      }}
    >
      {packages.map((p, i) => (
        <motion.div
          key={p.slug}
          className="absolute w-[250px] rounded-[22px] border border-white bg-white/80 px-5 py-[18px] backdrop-blur-lg"
          style={{
            left: 40 + i * 190,
            top: 44 + i * 52,
            zIndex: i + 1,
            boxShadow: `0 ${10 + i * 4}px ${30 + i * 7}px rgb(22 33 58 / ${0.06 + i * 0.02})`,
          }}
          variants={{
            hidden: { opacity: 0, x: -60, y: 30, rotate: -4 },
            show: { opacity: 1, x: 0, y: 0, rotate: 0, transition: { duration: 0.9, ease } },
          }}
          whileHover={{ y: -10, zIndex: 10, transition: { duration: 0.35, ease } }}
        >
          <div className="text-muted flex justify-between text-[15px]">
            <span>{p.name}</span>
            <span>All info</span>
          </div>
          <CountUp
            value={p.startingPrice}
            className="mt-1.5 block text-[26px] font-medium tracking-tight tabular-nums"
          />
          <Image
            src={packageMedia[p.slug].src}
            alt=""
            width={250}
            height={120}
            className="mt-4 h-[120px] w-full rounded-[14px] object-cover"
          />
        </motion.div>
      ))}
      <span className="text-muted absolute bottom-6 left-10 font-mono text-[11px] tracking-[0.1em] uppercase">
        Starting prices
      </span>
    </motion.div>
  );
}
