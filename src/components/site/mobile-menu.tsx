"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ease } from "@/components/motion";
import { nav } from "@/lib/site";

/** Phone-only menu: a round button that opens the section links under the header. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="bg-stock flex size-11 items-center justify-center rounded-full transition-transform active:scale-90"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <motion.path
            initial={false}
            animate={{ d: open ? "M4 4L14 14" : "M3 6L15 6" }}
            transition={{ duration: 0.35, ease }}
          />
          <motion.path
            initial={false}
            animate={{ d: open ? "M4 14L14 4" : "M3 12L15 12" }}
            transition={{ duration: 0.35, ease }}
          />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="bg-paper border-line absolute inset-x-0 top-full origin-top border-b px-4 pb-6 shadow-[0_20px_40px_rgb(22_33_58/0.08)]"
            initial={{ opacity: 0, y: -8, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.96, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease }}
          >
            {nav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease, delay: 0.05 + i * 0.05 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-navy border-line block border-t py-4 text-lg"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
