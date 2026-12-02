import type { PackageSlug } from "@/lib/types";

/**
 * How each package LOOKS (photos, card shape, short line). Prices and deliverables
 * stay in the database; this file is only design. Swap photos for Melissa's real work
 * by changing `src` (photos of Melissa's work live in public/work/).
 */
export const packageMedia: Record<
  PackageSlug,
  { src: string; alt: string; shape: "circle" | "square" | "edge"; short: string }
> = {
  starter: {
    src: "/work/birthday-towels.jpg",
    alt: "White towels printed with a 70th birthday design",
    shape: "circle",
    short: "Logo · colours · cards",
  },
  growth: {
    src: "/work/hand-fans.jpg",
    alt: "Pink branded hand fans for a hair business, with QR codes",
    shape: "square",
    short: "+ style guide · social kit",
  },
  premium: {
    src: "/work/gift-boxes.jpg",
    alt: "Branded gift boxes, bags and a cap for a luxury hair business",
    shape: "edge",
    short: "+ full identity · print",
  },
};
