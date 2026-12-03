"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ease } from "@/components/motion";
import { Portal } from "@/components/site/portal";
import { CaseStudy } from "./case-study";
import { FlipView } from "./flip-view";
import { works } from "./works";

/** The five cards in the fan, by index into `works`: towels, fans, boxes (centre), hoodie, frames. */
const FAN = [3, 1, 2, 7, 6];
/** Card slots as percentages of the fan box (designed at 1240 x 552). */
const SLOTS = [
  { l: 0, t: 2.5, w: 16.45, h: 72.5, ry: 22, z: 1 },
  { l: 17.98, t: 0, w: 18.63, h: 83.15, ry: 14, z: 2 },
  { l: 37.82, t: 11.96, w: 24.68, h: 88.04, ry: 0, z: 3 },
  { l: 63.71, t: 0.36, w: 18.63, h: 82.79, ry: -14, z: 2 },
  { l: 83.55, t: 2.5, w: 16.45, h: 72.5, ry: -22, z: 1 },
];
const CENTER = SLOTS[2];

/**
 * "Our works". Desktop and tablet: five tilted cards fan out as the section scrolls in,
 * float, and lift on hover; a click flips a card into a large view with previous / next,
 * and each piece has a case study. Phones: two perforated stamps that swap through the
 * work in a duotone (with a quiet toggle for true colour); a tap opens the case study.
 */
export function WorkSection() {
  const [open, setOpen] = useState<number | null>(null);
  const [study, setStudy] = useState<number | null>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const fanIn = useInView(fanRef, { once: true, amount: 0.25 });
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const smokeScale = useTransform(scrollYProgress, [0, 1], [1.25, 1.1]);
  // The heading drifts with scroll on wider screens only; on phones it stays put so
  // the space above and below it is even.
  const [drift, setDrift] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDrift(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const closeFlip = useCallback(() => setOpen(null), []);
  const closeStudy = useCallback(() => setStudy(null), []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-title"
      className="relative isolate mt-6 scroll-mt-16 overflow-clip bg-[#4a2a1a] sm:mt-10 md:pb-24"
    >
      {/* Smoke: one of Melissa's framed prints, blurred ahead of time into a warm haze. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url(/photos/works-haze.jpg)", scale: smokeScale }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 20% 10%, rgb(214 160 120 / .55), transparent), radial-gradient(60% 60% at 90% 30%, rgb(120 70 45 / .5), transparent), linear-gradient(180deg, rgb(196 140 100 / .35), rgb(60 32 20 / .6))",
        }}
      />
      <div aria-hidden="true" className="grain absolute inset-0 -z-10 opacity-35" />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[86px]">
        <motion.div
          style={{ y: drift ? titleY : 0 }}
          className="flex flex-col gap-4 py-14 sm:pt-24 sm:pb-16 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:pt-[104px]"
        >
          <h2
            id="work-title"
            className="flex-none text-[36px] leading-[1.04] text-[#3a1a0c]! sm:text-[48px] lg:text-[56px]"
          >
            View our
            <br />
            latest works
          </h2>
          <p className="max-w-[560px] text-[18px] leading-[1.35] text-[#2a140a] italic sm:text-[22px] lg:mt-6 lg:text-[24px]">
            Real pieces for real businesses, from the card in your hand to the bag your customer
            carries home.
          </p>
        </motion.div>
      </div>

      {/* Tablet and desktop: the fan. */}
      <div className="mx-auto hidden max-w-[1440px] px-6 md:block lg:px-[59px]">
        <div className="relative rounded-[4px] bg-[#141110] px-[3%] pt-[7%] pb-[5%] shadow-[0_0_0_14px_rgb(190_150_120/.42)]">
          <div className="flex items-start justify-center gap-[3%] lg:justify-start">
            <p className="mt-[2.2%] hidden w-[19%] flex-none text-[clamp(13px,1.2vw,16px)] leading-[1.35] text-white/88 italic lg:block">
              Fans, boxes, towels, banners, frames and more. Tap a card to see it up close.
            </p>
            <p
              aria-hidden="true"
              className="font-works text-[clamp(56px,7.9vw,104px)] leading-none font-extrabold tracking-[0.02em] whitespace-nowrap"
            >
              OUR WORKs
            </p>
          </div>

          <div
            ref={fanRef}
            className="[container-type:inline-size] relative mx-auto mt-[9%] aspect-[1240/552] w-full"
          >
            {FAN.map((idx, i) => {
              const s = SLOTS[i];
              const w = works[idx];
              const center = i === 2;
              return (
                <motion.div
                  key={w.slug}
                  className="absolute"
                  style={{ zIndex: s.z }}
                  initial={false}
                  animate={{
                    left: `${fanIn ? s.l : CENTER.l + (CENTER.w - s.w) / 2}%`,
                    top: `${fanIn ? s.t : CENTER.t + (CENTER.h - s.h) / 2}%`,
                    width: `${s.w}%`,
                    height: `${s.h}%`,
                    opacity: fanIn || center ? 1 : 0,
                  }}
                  transition={{ duration: 0.9, ease, delay: fanIn ? Math.abs(i - 2) * 0.09 : 0 }}
                >
                  <div
                    className="animate-float h-full w-full motion-reduce:animate-none"
                    style={{ animationDuration: "7s", animationDelay: `-${i * 1.3}s` }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(idx)}
                      aria-label={`Open ${w.title.toLowerCase()}`}
                      className="group relative block h-full w-full overflow-hidden rounded-[1.8cqw] bg-[#2a1d16] shadow-[0_20px_50px_rgb(0_0_0/.45)] transition-[transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] hover:shadow-[0_40px_80px_rgb(0_0_0/.6)]"
                      style={{ transform: `perspective(1200px) rotateY(${s.ry}deg)` }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform =
                          "perspective(1200px) rotateY(0deg) translateY(-16px) scale(1.04)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = `perspective(1200px) rotateY(${s.ry}deg)`)
                      }
                    >
                      <Image
                        src={w.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 320px, 26vw"
                        className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                        style={{ objectPosition: w.pos }}
                      />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(30_16_8/.72))]" />
                      {center && (
                        <span className="absolute top-[1.5cqw] left-[1.5cqw] rounded-full bg-white/28 px-[1.1cqw] py-[0.55cqw] text-[1.15cqw] backdrop-blur-md">
                          {w.chip}
                        </span>
                      )}
                      <span
                        className={`absolute inset-x-0 text-center tracking-[0.02em] uppercase ${
                          center ? "bottom-[2.4cqw] text-[1.8cqw]" : "bottom-[1.8cqw] text-[1.4cqw]"
                        }`}
                      >
                        {w.title}
                      </span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-[4%] flex justify-center gap-5">
            <button
              type="button"
              onClick={() => setOpen(works.length - 1)}
              aria-label="Open the last piece"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-[1.5px] border-white/85 transition-colors hover:bg-white hover:text-[#141110]"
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
            </button>
            <button
              type="button"
              onClick={() => setOpen(0)}
              aria-label="Open the first piece"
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
        </div>
      </div>

      {/* Phones: the stamps. */}
      <Stamps onOpen={setStudy} />

      <Portal>
        <div className="site contents">
          <FlipView
            index={open}
            onIndex={setOpen}
            onClose={closeFlip}
            onCaseStudy={(i) => setStudy(i)}
          />
          <CaseStudy index={study} onIndex={setStudy} onClose={closeStudy} />
        </div>
      </Portal>
    </section>
  );
}

const PALETTES = [
  { dark: "#14243f", light: "#ff9a52", cap: "#ffd2b0" },
  { dark: "#2b46c8", light: "#f6c8de", cap: "#2b46c8" },
];

const PAIRS = Math.ceil(works.length / 2);

/** A small round arrow button that sits quietly beside the counter. */
function StampArrow({ dir, onClick }: { dir: -1 | 1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? "Previous works" : "Next works"}
      className="flex size-8 items-center justify-center rounded-full border border-white/16 text-white/60 transition-colors hover:border-white/40 hover:text-white active:bg-white/10"
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={dir < 0 ? "M7.5 2.5L4 6l3.5 3.5" : "M4.5 2.5L8 6l-3.5 3.5"} />
      </svg>
    </button>
  );
}

/**
 * Phones: two stamps at a time. When the section first comes into view they swap
 * through every pair once on their own and land back on the first; after that,
 * the small arrows by the counter move between pairs.
 */
function Stamps({ onOpen }: { onOpen: (i: number) => void }) {
  const [pair, setPair] = useState(0);
  const [lower, setLower] = useState(0);
  const [real, setReal] = useState(false);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, amount: 0.4 });

  // The top stamp changes first and the lower one a beat later, like a hard cut.
  useEffect(() => {
    const t = setTimeout(() => setLower(pair), 200);
    return () => clearTimeout(t);
  }, [pair]);

  // One run through every pair on first view, ending where it started.
  useEffect(() => {
    if (!inView || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    const t = setInterval(() => {
      step += 1;
      setPair(step % PAIRS);
      if (step >= PAIRS) clearInterval(t);
    }, 1100);
    return () => clearInterval(t);
  }, [inView, touched]);

  const go = (d: number) => {
    setTouched(true);
    setPair((p) => (p + d + PAIRS) % PAIRS);
  };

  const a = (pair * 2) % works.length;
  const b = (lower * 2 + 1) % works.length;

  return (
    <div className="bg-black px-6 pt-14 pb-12 md:hidden">
      <div className="flex items-end justify-between gap-4">
        <p className="font-works text-[34px] leading-none font-extrabold tracking-[0.01em]">
          OUR
          <br />
          WORKs
        </p>
        <p className="w-[150px] text-right text-[13px] leading-[1.35] text-white/70 italic">
          Fans, boxes, towels, banners, frames and more.
        </p>
      </div>

      <div ref={box} className="mx-auto mt-12 flex max-w-[340px] flex-col gap-1.5">
        {[a, b].map((i, k) => (
          <Stamp
            key={k}
            index={i}
            palette={PALETTES[i % 2]}
            real={real}
            onOpen={() => {
              setTouched(true);
              onOpen(i);
            }}
          />
        ))}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            aria-pressed={real}
            onClick={() => setReal((r) => !r)}
            className="flex h-6 items-center gap-1.5 rounded-full border border-white/16 pr-2.5 pl-[7px] text-[11px] tracking-[0.01em] text-white/50 transition-colors hover:border-white/40 hover:text-white/90"
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              aria-hidden="true"
              className={`transition-transform duration-500 ${real ? "rotate-180" : ""}`}
            >
              <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M6 1a5 5 0 0 1 0 10z" fill="currentColor" />
            </svg>
            {real ? "Stamp effect" : "True colour"}
          </button>
        </div>
      </div>

      <p className="mt-8 text-[11px] text-white/40">Tap a stamp to read its story</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <StampArrow dir={-1} onClick={() => go(-1)} />
          <p
            aria-live="polite"
            className="min-w-[64px] text-center text-[13px] text-white/60 tabular-nums"
          >
            0{a + 1}–0{a + 2}
            <span className="text-white/35"> / 0{works.length}</span>
          </p>
          <StampArrow dir={1} onClick={() => go(1)} />
        </div>
        <Link
          href="/enquire"
          className="flex h-12 items-center gap-2.5 rounded-full bg-white pr-2 pl-5 text-[15px] font-semibold text-[#111]"
        >
          Start yours
          <span className="flex size-[34px] items-center justify-center rounded-full bg-[#111]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}

const PERFORATION =
  "radial-gradient(circle 4.6px at center, transparent 96%, #000) -6px -6px / 12px 12px, linear-gradient(#000 0 0) content-box";

function Stamp({
  index,
  palette,
  real,
  onOpen,
}: {
  index: number;
  palette: (typeof PALETTES)[number];
  real: boolean;
  onOpen: () => void;
}) {
  const w = works[index];
  return (
    <div
      className="relative isolate aspect-[318/204] w-full p-1.5 transition-[background-color] duration-600"
      style={{
        backgroundColor: real ? "#000" : palette.dark,
        WebkitMask: PERFORATION,
        mask: PERFORATION,
      }}
    >
      <Image
        src={w.src}
        alt={w.alt}
        fill
        sizes="340px"
        className="object-cover mix-blend-screen transition-[filter] duration-600"
        style={{
          objectPosition: w.pos,
          filter: real ? "none" : "grayscale(1) contrast(1.35) brightness(1.05)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-multiply transition-opacity duration-600"
        style={{ background: palette.light, opacity: real ? 0 : 1 }}
      />
      <div
        className="grain absolute inset-0 transition-opacity duration-600"
        style={{ opacity: real ? 0.12 : 0.45 }}
      />
      <p
        className="absolute top-2.5 right-3 text-right text-[10px] leading-[1.15] font-semibold tracking-[-0.01em] transition-colors duration-600"
        style={{
          color: real ? "#fff" : palette.cap,
          textShadow: real ? "0 1px 8px rgb(0 0 0 / .55)" : "none",
        }}
      >
        {w.title}
        <br />
        Melissa Branded
      </p>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Read the case study: ${w.title}`}
        className="absolute inset-0 z-10"
      />
    </div>
  );
}
