import { bestPackageFor } from "../../lib/budget";
import type { AdvisorInput, AdvisorReply, Package } from "../../lib/types";

/**
 * Rule-based advisor used when Gemini is missing, slow or down, so the demo never breaks.
 * Same never rule as the AI: no final prices, no discounts.
 */
export function fallbackAdvice(input: AdvisorInput, packages: Package[]): AdvisorReply {
  const best = bestPackageFor(input.budget, packages);
  const cheapest = packages[0];

  if (!best) {
    return {
      suggested: null,
      source: "fallback",
      message: `${cheapest.name} is the lowest we can go and still do the work properly, so it's worth saving towards it. Your brand will be worth the wait.`,
    };
  }

  return {
    suggested: best.slug,
    source: "fallback",
    message: `${best.name} is a good fit: ${best.summary.toLowerCase()} Choose it and Melissa will send your exact quote.`,
  };
}
