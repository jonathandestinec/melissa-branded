import "server-only";
import { sql } from "./db";
import { samplePackages } from "./sample-data";
import type { Package, PackageSlug } from "./types";

type PackageRow = {
  slug: PackageSlug;
  name: string;
  summary: string;
  includes: string[];
  starting_price: number;
  sort_order: number;
};

/**
 * The ONE way to read packages. The packages section, comparison table,
 * advisor and enquiry form all call this, so a price change in the
 * dashboard shows up everywhere at once.
 */
export async function getPackages(): Promise<Package[]> {
  if (!sql) return samplePackages;
  const rows = (await sql`
    select slug, name, summary, includes, starting_price, sort_order
    from packages order by sort_order
  `) as PackageRow[];
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    summary: r.summary,
    includes: r.includes,
    startingPrice: Number(r.starting_price),
    sortOrder: r.sort_order,
  }));
}

export async function getPackage(slug: PackageSlug): Promise<Package | undefined> {
  return (await getPackages()).find((p) => p.slug === slug);
}
