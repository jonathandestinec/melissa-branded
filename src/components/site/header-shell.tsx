"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The floating dark pill: a WhatsApp button, the logo, and a menu that drops down
 * under it. It stays at the top of every public page.
 */
export function HeaderShell({
  logo,
  chat,
  links,
}: {
  logo: ReactNode;
  /** Telegram or WhatsApp, from chatChannel(); null opens the enquiry form. */
  chat: { href: string; label: string } | null;
  links: readonly { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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

  const icon =
    "flex size-11 items-center justify-center rounded-full transition-colors hover:bg-white/10";

  return (
    <header
      className="fixed inset-x-0 z-40 flex justify-center px-4"
      style={{ top: "calc(12px + env(safe-area-inset-top, 0px))" }}
    >
      <div ref={ref} className="relative w-full max-w-[440px]">
        <div className="bg-navy flex h-14 items-center justify-between rounded-[18px] px-1.5 text-white shadow-[0_10px_30px_rgb(0_0_0/0.18)]">
          <a
            href={chat ? chat.href : "/enquire"}
            target={chat ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={chat ? chat.label : "Send Melissa an enquiry"}
            className={icon}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <Link href="/" className="flex items-center gap-2 rounded-full px-2 py-1.5 font-semibold">
            {logo}
            <span className="text-[15px] tracking-tight">Melissa Branded</span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className={icon}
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
        <AnimatePresence>
          {open && (
            <motion.nav
              id="site-menu"
              aria-label="Main"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-navy absolute inset-x-0 top-[62px] flex flex-col gap-1 rounded-[18px] p-3 text-white shadow-[0_10px_30px_rgb(0_0_0/0.18)]"
            >
              {links.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 rounded-xl px-3 py-2.5 text-lg hover:bg-white/10"
                >
                  <span className="font-mono text-[11px] text-white/50">0{i + 1}</span>
                  {l.label}
                </Link>
              ))}
              <Link
                href="/enquire"
                onClick={() => setOpen(false)}
                className="bg-orange hover:bg-orange-dark mt-2 rounded-xl px-3 py-3 text-center font-semibold"
              >
                Enquire
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
