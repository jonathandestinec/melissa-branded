"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const LINES = [
  "Your work deserves\nto be seen.",
  "Let’s make it\nfeel like you.",
  "Small budget.\nStill a real brand.",
];
const SEEN_KEY = "intro-seen";
const LINE_MS = 1650;

/** Three leaf-shaped lenses of the same portrait, each refracting it at its own angle. */
const LENSES = [
  {
    box: "left-[12%] top-[-30%] size-[62vmax]",
    tilt: -38,
    to: -32,
    s: [1, 1.04],
    pos: "46% 40%",
    inner: 38,
    scale: 1.08,
  },
  {
    box: "left-[36%] top-[20%] size-[54vmax]",
    tilt: 52,
    to: 46,
    s: [1.02, 0.98],
    pos: "54% 55%",
    inner: -52,
    scale: 1.22,
  },
  {
    box: "left-[23%] top-[4%] size-[56vmax]",
    tilt: 8,
    to: 14,
    s: [0.98, 1.03],
    pos: "50% 46%",
    inner: -8,
    scale: 1.02,
  },
];

/**
 * The first thing a visitor sees, once per visit: a portrait seen through refracting
 * lenses while three short lines swap, then it lifts away (about five seconds).
 * Skipped for people who ask for less motion.
 */
export function IntroLoader() {
  const reduce = useReducedMotion();
  // Rendered from the first paint so the page never flashes before it.
  const [show, setShow] = useState(true);
  const [i, setI] = useState(0);
  // Returning visitors: drop the intro at once, without its exit animation.
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen || reduce) {
      setInstant(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const tick = setInterval(() => setI((n) => Math.min(n + 1, LINES.length - 1)), LINE_MS);
    const done = setTimeout(
      () => {
        setShow(false);
        document.documentElement.style.overflow = "";
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
      },
      LINE_MS * LINES.length + 120,
    );
    return () => {
      clearInterval(tick);
      clearTimeout(done);
      document.documentElement.style.overflow = "";
    };
  }, [reduce]);

  if (instant) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          aria-hidden="true"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] overflow-hidden bg-[#1a0f0a]"
          // Without JavaScript the intro still clears itself after three seconds.
          style={{ animation: "intro-out 0.6s ease 5s forwards" }}
        >
          <style>{"@keyframes intro-out{to{opacity:0;visibility:hidden}}"}</style>
          <div
            className="absolute -inset-10 scale-110 bg-cover bg-no-repeat blur-[22px] brightness-[.82] saturate-[1.15]"
            style={{
              backgroundImage: "url(/photos/intro-face.jpg)",
              backgroundPosition: "50% 42%",
            }}
          />
          {LENSES.map((l, k) => (
            <motion.div
              key={k}
              className={`absolute overflow-hidden rounded-[0_100%_0_100%] shadow-[0_0_0_1px_rgb(255_255_255/.18),0_30px_80px_rgb(0_0_0/.25)] ${l.box}`}
              initial={{ rotate: l.tilt, scale: l.s[0] }}
              animate={{ rotate: l.to, scale: l.s[1] }}
              transition={{
                duration: 2.2,
                ease: [0.45, 0, 0.2, 1],
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <div
                className="absolute -inset-[30%] bg-cover bg-no-repeat"
                style={{
                  backgroundImage: "url(/photos/intro-face.jpg)",
                  backgroundPosition: l.pos,
                  transform: `rotate(${l.inner}deg) scale(${l.scale})`,
                }}
              />
              {/* The prism edge: a thin rainbow ring where the lens bends the light. */}
              <div
                className="absolute inset-0 rounded-[inherit] opacity-90 mix-blend-screen blur-[6px]"
                style={{
                  padding: 14,
                  background:
                    "conic-gradient(from 200deg, rgb(255 80 80 / 0), rgb(255 170 60 / .55), rgb(255 240 120 / 0), rgb(90 220 255 / .45), rgb(170 90 255 / .5), rgb(255 80 80 / 0))",
                  WebkitMask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
            </motion.div>
          ))}
          <div className="grain absolute inset-0 opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,rgb(0_0_0/0),rgb(0_0_0/.35))]" />

          <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-20">
            <AnimatePresence mode="wait">
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                className="text-[40px] leading-[1.02] font-semibold tracking-[-0.035em] whitespace-pre-line text-[#fffaf5] [text-shadow:0_2px_30px_rgb(40_15_0/.35)] sm:text-[56px] lg:text-[64px]"
              >
                {LINES[i]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-16 left-1/2 h-0.5 w-[120px] -translate-x-1/2 overflow-hidden rounded-sm bg-white/20">
            <motion.div
              className="h-full origin-left bg-[#fffaf5]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: (LINE_MS * LINES.length) / 1000, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
