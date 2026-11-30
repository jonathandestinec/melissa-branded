"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";
import { CountUp, ease } from "@/components/motion";
import { Grain } from "./grain";

/**
 * The Orvo-style glass stack: frosted blue cards over a blurred photo.
 * One big card (title, subtitle, thumbnail, two meta fields), then label/number rows.
 * Used for the advisor result and the enquiry summary.
 *
 * Motion: the photo drifts slowly as you scroll; when `stateKey` changes the old stack
 * lifts away and the new cards arrive one by one.
 */
export function GlassPanel({
  photo = "/photos/process-chart.jpg",
  className = "",
  stateKey = "default",
  children,
}: {
  photo?: string;
  className?: string;
  /** Change this to play the swap animation (e.g. "empty" -> "result"). */
  stateKey?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      className={`rounded-media relative flex [transform:translateZ(0)] items-center justify-center overflow-hidden p-6 ${className}`}
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease }}
    >
      <motion.div className="absolute -inset-[8%]" style={{ y }}>
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 700px, 100vw"
          className="photo-grade object-cover blur-[2px]"
        />
      </motion.div>
      <Grain />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stateKey}
          className="relative flex w-full max-w-[340px] flex-col gap-1.5 text-white"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          exit="exit"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
            exit: { opacity: 0, y: -12, filter: "blur(6px)", transition: { duration: 0.3, ease } },
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

const glass = "bg-glass border border-white/15 backdrop-blur-xl";

const item: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
};

export function GlassCard({
  title,
  subtitle,
  thumb,
  meta = [],
  children,
}: {
  title: string;
  subtitle?: string;
  thumb?: string;
  meta?: { label: string; value: string }[];
  children?: ReactNode;
}) {
  return (
    <motion.div variants={item} layout className={`${glass} rounded-[22px] px-5 py-[18px]`}>
      <div className="flex justify-between gap-4">
        <div>
          <p className="text-base font-medium">{title}</p>
          {subtitle && <p className="mt-1 text-[13px] text-white/75">{subtitle}</p>}
        </div>
        {thumb && (
          <Image
            src={thumb}
            alt=""
            width={84}
            height={84}
            className="h-[84px] w-[84px] rounded-2xl object-cover"
          />
        )}
      </div>
      {meta.length > 0 && (
        <div className="mt-6 flex gap-9">
          {meta.map((m) => (
            <div key={m.label}>
              <p className="text-xs text-white/70">{m.label}</p>
              <p className="mt-0.5 text-sm">{m.value}</p>
            </div>
          ))}
        </div>
      )}
      {children}
    </motion.div>
  );
}

/** Label on the left, a naira amount on the right that counts up when it appears. */
export function GlassRow({
  label,
  note,
  amount,
}: {
  label: string;
  note?: string;
  amount: number;
}) {
  return (
    <motion.div
      variants={item}
      layout
      className={`${glass} flex items-center justify-between rounded-[18px] px-5 py-3.5`}
    >
      <div>
        <p className="text-[13px]">{label}</p>
        {note && <p className="mt-0.5 text-xs text-white/70">{note}</p>}
      </div>
      <CountUp value={amount} className="text-2xl tracking-tight tabular-nums" />
    </motion.div>
  );
}
