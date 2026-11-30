import type { PackageSlug } from "@/lib/types";

/**
 * How each package LOOKS (photos, card shape, short line). Prices and deliverables
 * stay in the database; this file is only design. Swap photos for Melissa's real work
 * by changing `src` (files live in public/photos/, credits in public/photos/CREDITS.md).
 */
export const packageMedia: Record<
  PackageSlug,
  { src: string; alt: string; shape: "circle" | "square" | "edge"; short: string }
> = {
  starter: {
    src: "/photos/cards-orange.jpg",
    alt: "Blank business cards on an orange background",
    shape: "circle",
    short: "Logo · colours · cards",
  },
  growth: {
    src: "/photos/process-chart.jpg",
    alt: "Blue process colour chart",
    shape: "square",
    short: "+ style guide · social kit",
  },
  premium: {
    src: "/photos/desk-card.jpg",
    alt: "Business card on a stone tray on a dark desk",
    shape: "edge",
    short: "+ full identity · print",
  },
};
