"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { ease } from "@/components/motion";
import { works } from "./works";

/**
 * A work card flipped open into a large view: the photo (or Berudah's process video)
 * on one side, the story on the other, with previous / next, a case study and the way
 * to start one like it. Arrow keys move between pieces; Escape closes.
 */
export function FlipView({
  index,
  onIndex,
  onClose,
  onCaseStudy,
}: {
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
  onCaseStudy: (i: number) => void;
}) {
  const dir = useRef(0);
  const opened = useRef(true);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) {
      opened.current = true;
      return;
    }
    closeBtn.current?.focus();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [isOpen]);

  const go = (d: number) => {
    if (index === null) return;
    dir.current = d;
    opened.current = false;
    onIndex((index + d + works.length) % works.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const w = index !== null ? works[index] : null;
  const first = opened.current;

  return (
    <AnimatePresence>
      {w && index !== null && (
        <motion.div
          key="flip"
          role="dialog"
          aria-modal="true"
          aria-label={w.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgb(12_9_8/.9)] backdrop-blur-[14px]"
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="fixed top-4 right-4 z-10 flex size-12 items-center justify-center rounded-full border-[1.5px] border-white/40 bg-black/30 text-white transition-colors hover:bg-white hover:text-[#141110] sm:top-10 sm:right-12 sm:size-[52px]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>

          <div className="mx-auto flex min-h-full max-w-[1180px] flex-col items-center gap-8 px-5 pt-20 pb-10 sm:px-10 lg:flex-row lg:gap-[70px] lg:py-16">
            <AnimatePresence mode="popLayout" initial={true}>
              <motion.div
                key={w.slug}
                initial={
                  first
                    ? { rotateY: -180, scale: 0.55, opacity: 0 }
                    : { x: dir.current * 140, rotateY: dir.current * -28, opacity: 0 }
                }
                animate={{ rotateY: 0, scale: 1, x: 0, opacity: 1 }}
                exit={{ x: dir.current * -100, opacity: 0, transition: { duration: 0.3 } }}
                transition={{ duration: first ? 1 : 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ transformPerspective: 1600 }}
                className="relative aspect-[520/680] w-full max-w-[420px] flex-none overflow-hidden rounded-[24px] shadow-[0_50px_120px_rgb(0_0_0/.6)] sm:max-w-[460px] lg:w-[44%] lg:max-w-[520px] lg:rounded-[28px]"
              >
                {w.video ? (
                  <video
                    src={w.video}
                    poster={w.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={w.alt}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={w.src}
                    alt={w.alt}
                    fill
                    sizes="(min-width: 1024px) 520px, 90vw"
                    className="object-cover"
                    style={{ objectPosition: w.pos }}
                  />
                )}
                <span className="absolute top-5 left-5 rounded-full bg-white/28 px-4 py-2 text-sm backdrop-blur-md">
                  {w.chip}
                </span>
              </motion.div>
            </AnimatePresence>

            <motion.div
              key={`info-${w.slug}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.2 }}
              className="w-full max-w-[460px] lg:max-w-[470px]"
            >
              <p className="font-mono text-[13px] tracking-[0.12em] text-white/55">
                0{index + 1} / 0{works.length}
              </p>
              <h3 className="font-works! mt-4 text-[30px] leading-[1.05] font-bold! tracking-normal! uppercase sm:text-[40px] lg:text-[46px]">
                {w.title}
              </h3>
              <p className="mt-5 text-[17px] leading-[1.5] text-white/78 sm:text-[20px]">
                {w.body}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onCaseStudy(index)}
                  className="flex h-12 items-center gap-2.5 rounded-full border-[1.5px] border-white/35 px-5 text-[15px] font-medium transition-colors hover:border-white hover:bg-white/8"
                >
                  Read the case study
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 3.5h5a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 0 7 12H2zM14 3.5H9.5A1.5 1.5 0 0 0 8 5v8.5A1.5 1.5 0 0 1 9.5 12H14z" />
                  </svg>
                </button>
                <Link
                  href="/enquire"
                  className="flex h-12 items-center gap-2.5 rounded-full bg-white px-5 text-[15px] font-semibold text-[#141110] transition-colors hover:bg-[#ffd9bf]"
                >
                  Start one like this
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
              </div>
              <div className="mt-10 flex gap-4 lg:mt-24">
                <button
                  type="button"
                  aria-label="Previous piece"
                  onClick={() => go(-1)}
                  className="flex h-[52px] w-[68px] items-center justify-center rounded-full border-[1.5px] border-white/85 transition-colors hover:bg-white hover:text-[#141110]"
                >
                  <svg
                    width="22"
                    height="12"
                    viewBox="0 0 22 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 6H1M6 1L1 6l5 5" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next piece"
                  onClick={() => go(1)}
                  className="flex h-[52px] w-[84px] items-center justify-center rounded-full border-[1.5px] border-white/85 transition-colors hover:bg-white hover:text-[#141110]"
                >
                  <svg
                    width="24"
                    height="12"
                    viewBox="0 0 24 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M1 6h22M18 1l5 5-5 5" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
