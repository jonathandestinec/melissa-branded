import { bestPackageFor } from "@/lib/budget";
import { formatNaira } from "@/lib/format";
import type { AdvisorInput, AdvisorReply, Package } from "@/lib/types";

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
      message: `Thanks for sharing your budget. Our packages start from ${formatNaira(
        cheapest.startingPrice,
      )} for ${cheapest.name}. That's the lowest we can go and still do the work properly, so it's worth saving towards it. When you're ready, pick a package and send an enquiry.`,
    };
  }

  return {
    suggested: best.slug,
    source: "fallback",
    message: `With a budget of ${formatNaira(input.budget)}, ${best.name} is a good fit: ${best.summary.toLowerCase()} It starts from ${formatNaira(
      best.startingPrice,
    )}. Send an enquiry for an exact quote.`,
  };
}
