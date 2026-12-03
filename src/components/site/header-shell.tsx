"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { openAdvisor } from "@/features/advisor/open-advisor";

/**
 * The top bar of every public page: the logo, the section links, "Find my package"
 * (opens the advisor) and the orange Enquire button. It turns into a frosted bar once
 * the page scrolls, and folds the links into a menu on phones.
 */
export function HeaderShell({
  logo,
  links,
}: {
  logo: ReactNode;
  links: readonly { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // The advisor lives on the homepage; from any other page, go there and open it.
  const findPackage = () => (pathname === "/" ? openAdvisor() : window.location.assign("/#advisor"));
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, [open]);

  const link = "text-[15px] text-white/70 transition-colors hover:text-white";

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
        scrolled || open
          ? "bg-night/75 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white"
          aria-label="Melissa Branded, home"
        >
          {logo}
          <span className="text-[17px] font-semibold tracking-[-0.02em] sm:text-[19px]">
            melissa branded
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={link}>
              {l.label}
            </Link>
          ))}
          <button type="button" onClick={findPackage} className={link}>
            Find my package
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/enquire"
            className="bg-orange rounded-pill flex h-10 items-center px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#ff7d2e] sm:h-12 sm:px-[22px]"
          >
            Enquire
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d={open ? "M4 4l10 10M14 4L4 14" : "M3 6.5h12M3 11.5h12"}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Main"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pt-2 pb-6">
              {links.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 rounded-xl py-3 text-[28px] font-semibold tracking-[-0.03em] text-white"
                >
                  <span className="font-mono text-[11px] font-normal tracking-normal text-white/40">
                    0{i + 1}
                  </span>
                  {l.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  findPackage();
                }}
                className="flex items-baseline gap-3 rounded-xl py-3 text-left text-[28px] font-semibold tracking-[-0.03em] text-white"
              >
                <span className="font-mono text-[11px] font-normal tracking-normal text-white/40">
                  0{links.length + 1}
                </span>
                Find my package
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
