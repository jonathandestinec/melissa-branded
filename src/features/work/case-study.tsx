"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { ease } from "@/components/motion";
import { studioSteps, works } from "./works";

/**
 * A short case study for one piece, on a cream sheet that slides up over the page:
 * the photo, who it was for, the brief, what was made, how it went and what was
 * delivered, then the studio's three steps. Photo beside the story on wide screens,
 * above it on phones. Escape or "Back to the work" closes it.
 */
export function CaseStudy({
  index,
  onIndex,
  onClose,
}: {
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const sheet = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    back.current?.focus();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // Capture phase, so Escape closes only the case study and not the view under it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey, true);
    };
  }, [isOpen, onClose]);

  const w = index !== null ? works[index] : null;

  const next = () => {
    if (index === null) return;
    onIndex((index + 1) % works.length);
    sheet.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {w && index !== null && (
        <motion.div
          key="case"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/60" />
          <motion.article
            ref={sheet}
            role="dialog"
            aria-modal="true"
            aria-label={`Case study: ${w.title}`}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%", transition: { duration: 0.4, ease } }}
            transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
            className="bg-cream text-coal absolute inset-x-0 top-[max(24px,env(safe-area-inset-top))] bottom-0 overflow-y-auto rounded-t-[26px] sm:inset-x-4 sm:top-6 sm:rounded-t-[28px] lg:inset-x-[max(24px,calc((100vw-1322px)/2))] lg:top-10"
          >
            <div
              aria-hidden="true"
              className="mx-auto mt-2.5 h-1 w-10 rounded bg-[#d9cfc4] sm:hidden"
            />
            <div className="bg-cream/90 sticky top-0 z-10 flex items-center justify-between px-5 py-4 backdrop-blur sm:px-10 sm:py-6 lg:px-[74px] lg:pt-11">
              <button
                ref={back}
                type="button"
                onClick={onClose}
                className="hover:text-orange flex items-center gap-2.5 text-[15px] font-medium transition-colors"
              >
                <svg
                  width="20"
                  height="12"
                  viewBox="0 0 20 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 6H1M6 1L1 6l5 5" />
                </svg>
                Back to the work
              </button>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#8a7d72] sm:text-[13px]">
                CASE STUDY · 0{index + 1} / 0{works.length}
              </p>
            </div>

            <motion.div
              key={w.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
              className="flex flex-col gap-8 px-5 pb-10 sm:px-10 lg:flex-row lg:gap-[70px] lg:px-[74px] lg:pb-16"
            >
              <div className="relative aspect-[4/3] w-full flex-none overflow-hidden rounded-[18px] sm:aspect-auto sm:h-[min(440px,46vh)] lg:sticky lg:top-28 lg:aspect-[470/660] lg:h-auto lg:w-[38%] lg:max-w-[470px] lg:self-start lg:rounded-[22px]">
                <Image
                  src={w.src}
                  alt={w.alt}
                  fill
                  sizes="(min-width: 1024px) 470px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: w.pos }}
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/30 px-4 py-2 text-sm text-white backdrop-blur-md sm:top-5 sm:left-5">
                  {w.chip}
                </span>
              </div>

              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-clay font-mono text-[11px] tracking-[0.14em] uppercase sm:text-[12px]">
                  {w.client}
                </p>
                <h3 className="font-works! mt-3 text-[28px] leading-[1.05] font-bold! tracking-normal! uppercase sm:text-[40px] lg:text-[clamp(36px,3.5vw,50px)]">
                  {w.title}
                </h3>
                <p className="mt-3 max-w-[600px] text-[17px] leading-[1.4] text-[#3b302a] italic sm:mt-4 sm:text-[22px]">
                  {w.line}
                </p>

                <dl className="border-sand mt-7 grid grid-cols-1 gap-x-10 gap-y-6 border-t pt-7 sm:mt-9 sm:grid-cols-2 sm:gap-y-8 sm:pt-8">
                  {[
                    ["The brief", w.brief],
                    ["What we made", w.made],
                    ["How it went", w.outcome],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-clay font-mono text-[11px] tracking-[0.14em] uppercase sm:text-[12px]">
                        {k}
                      </dt>
                      <dd className="mt-2 text-[15px] leading-[1.55] text-[#3b302a] sm:text-[17px]">
                        {v}
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-clay font-mono text-[11px] tracking-[0.14em] uppercase sm:text-[12px]">
                      Delivered
                    </dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {w.delivered.map((d) => (
                        <span
                          key={d}
                          className="border-sand flex h-8 items-center rounded-full border px-3.5 text-sm text-[#3b302a]"
                        >
                          {d}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="min-h-10 flex-1" />
                <ol className="border-sand grid grid-cols-1 border-y sm:grid-cols-3">
                  {studioSteps.map((s, i) => (
                    <li
                      key={s.n}
                      className={`border-sand py-5 sm:py-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l sm:pl-6" : ""} sm:pr-6`}
                    >
                      <p className="text-orange font-mono text-[12px] tracking-[0.14em]">{s.n}</p>
                      <p className="mt-2 text-[18px] font-semibold tracking-[-0.01em]">{s.title}</p>
                      <p className="mt-1.5 text-sm leading-normal text-[#6b5f56]">{s.text}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href="/enquire"
                    className="bg-coal hover:bg-orange flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold text-white transition-colors"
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
                  <button
                    type="button"
                    onClick={next}
                    className="hover:text-orange flex items-center justify-center gap-2.5 py-2 text-[15px] font-medium transition-colors"
                  >
                    Next case study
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
              </div>
            </motion.div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
