import type { Package } from "./types";

/**
 * SAMPLE packages and prices. Not Melissa's real ones.
 * The site uses these when DATABASE_URL is not set, so anyone can run it with no secrets.
 * Keep db/seed.sql in step with this file.
 */
export const samplePackages: Package[] = [
  {
    slug: "starter",
    name: "Starter",
    summary: "The essentials to look like a real business.",
    includes: ["Logo design (2 concepts, 2 revisions)", "Colour palette", "Business card design"],
    startingPrice: 50000,
    sortOrder: 1,
  },
  {
    slug: "growth",
    name: "Growth",
    summary: "A consistent brand across print and social.",
    includes: ["Brand style guide", "Social media profile kit", "Flyer or letterhead design"],
    startingPrice: 150000,
    sortOrder: 2,
  },
  {
    slug: "premium",
    name: "Premium",
    summary: "A complete identity, ready for launch.",
    includes: [
      "Full brand identity system",
      "Packaging or signage design",
      "Printed starter pack",
      "Launch social content",
    ],
    startingPrice: 350000,
    sortOrder: 3,
  },
];
