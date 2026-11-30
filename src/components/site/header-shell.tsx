"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Sticky header that gains a hairline and soft shadow once the page scrolls. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-xl transition-[background-color,box-shadow] duration-500 ${
        scrolled
          ? "bg-paper/85 shadow-[0_1px_0_rgb(221_214_201/0.7),0_8px_30px_rgb(22_33_58/0.05)]"
          : "bg-paper/0"
      }`}
    >
      {children}
    </header>
  );
}
