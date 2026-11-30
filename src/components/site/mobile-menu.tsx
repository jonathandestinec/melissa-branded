"use client";

import Link from "next/link";
import { useState } from "react";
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
        className="bg-stock flex size-11 items-center justify-center rounded-full"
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
          {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 6h12M3 12h12" />}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="bg-paper border-line absolute inset-x-0 top-full border-b px-4 pb-6"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-navy border-line block border-t py-4 text-lg"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
