"use client";

/**
 * Shared motion building blocks. Use these instead of writing animations by hand, so the
 * whole site moves the same calm way: short rises, soft fades, one easing curve.
 * Everything respects the visitor's "reduce motion" setting (see MotionProvider).
 */
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

/** The house easing: quick start, long soft landing. */
export const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease }}>
      {children}
    </MotionConfig>
  );
}

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** Fades and rises into place the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "header" | "p";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  );
}

/** A group whose StaggerItem children arrive one after another. */
export function Stagger({
  children,
  className,
  gap = 0.08,
  delay = 0,
  as = "div",
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  as?: "div" | "ul";
  /** true: play on page load (above the fold) instead of on scroll. */
  onLoad?: boolean;
}) {
  const Tag = motion[as];
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
  };
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      {...(onLoad
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, amount: 0.15 } })}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={rise}>
      {children}
    </Tag>
  );
}

/**
 * Headline that rises in word by word from behind a mask. Screen readers get the
 * plain sentence once.
 */
export function SplitHeading({
  text,
  muted,
  as = "h2",
  className,
  onLoad = false,
  delay = 0,
}: {
  text: string;
  /** Optional quieter second beat, shown in grey after `text`. */
  muted?: string;
  as?: "h1" | "h2";
  className?: string;
  onLoad?: boolean;
  delay?: number;
}) {
  const Tag = motion[as];
  const loud = text.split(" ");
  const words = [...loud, ...(muted ? muted.split(" ") : [])];
  return (
    <Tag
      className={className}
      aria-label={muted ? `${text} ${muted}` : text}
      initial="hidden"
      {...(onLoad
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, amount: 0.5 } })}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.045, delayChildren: delay } },
      }}
    >
      {words.map((w, i) => (
        <span key={i}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          >
            <motion.span
              className={`inline-block ${i >= loud.length ? "text-muted" : ""}`}
              variants={{
                hidden: { y: "105%" },
                show: { y: 0, transition: { duration: 0.9, ease } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/** A naira amount that counts up when first seen, and glides when it changes. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  // Render the real amount on the server and in the browser, so search engines,
  // screenshots and reduced-motion visitors never see ₦0 and nothing mismatches.
  // The count-up from 0 only plays once the number scrolls into view.
  const mv = useMotionValue(value);
  const counted = useRef(false);
  const text = useTransform(mv, (v) => naira.format(Math.round(v)));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(value);
      return;
    }
    const from = counted.current ? mv.get() : 0;
    counted.current = true;
    const controls = animate(mv, value, { from, duration: 1.1, ease });
    return () => controls.stop();
  }, [inView, value, mv, reduce]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
