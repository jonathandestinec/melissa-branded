import type { BudgetFlag, Package } from "./types";

/**
 * Compares a client's budget with a package's starting price.
 * below:  less than the starting price
 * within: from the starting price up to (not including) the next tier's starting price
 * above:  at or over the next tier's starting price (top tier: 1.5x its own starting price)
 *
 * Used by the enquiry form, the Telegram alert and the dashboard, so they all agree.
 */
export function budgetFlag(budget: number, pkg: Package, all: Package[]): BudgetFlag {
  if (budget < pkg.startingPrice) return "below";
  const next = [...all]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .find((p) => p.sortOrder > pkg.sortOrder);
  const ceiling = next ? next.startingPrice : pkg.startingPrice * 1.5;
  return budget < ceiling ? "within" : "above";
}

/** Highest package the budget reaches, or null if it is below the cheapest one. */
export function bestPackageFor(budget: number, all: Package[]): Package | null {
  const affordable = all
    .filter((p) => budget >= p.startingPrice)
    .sort((a, b) => b.sortOrder - a.sortOrder);
  return affordable[0] ?? null;
}
