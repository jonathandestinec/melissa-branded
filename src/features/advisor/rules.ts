import { bestPackageFor } from "../../lib/budget";
import { formatNaira } from "../../lib/format";
import type { AdvisorInput, AdvisorReply, Package } from "../../lib/types";

/** Words that mean the client is asking for a discount or a final price. */
const DISCOUNT_ASK =
  /discount|final price|exact price|last price|best price|cheaper|reduce|lower (the )?price|negotiat|price cut|slash/i;

export const asksForDiscount = (text: string) => DISCOUNT_ASK.test(text);

export const NEVER_RULE_REPLY =
  "Melissa doesn't give discounts or final prices here. Each package starts from the price shown, and she confirms your exact quote after you send an enquiry.";

/** The reply already turns the discount down, so the never rule doesn't need repeating. */
const ALREADY_REFUSED = /(no|n't|not|never)[^.]{0,40}(discount|final price)/i;

export const belowCheapestMessage = (budget: number, cheapest: Package) =>
  `${formatNaira(budget)} is below ${cheapest.name}, which starts from ${formatNaira(cheapest.startingPrice)}: the lowest it can be done for properly. It's worth saving towards ${cheapest.name}, and your brand will be worth the wait.`;

/**
 * The owner's rules, checked in code because a model can't be trusted to follow them
 * every time:
 * - a budget below the cheapest package never gets a package suggested;
 * - a suggested package never starts above the client's budget;
 * - a request for a discount or a final price is always refused first.
 */
export function enforceRules(
  input: AdvisorInput,
  packages: Package[],
  reply: AdvisorReply,
): AdvisorReply {
  let out = reply;
  const cheapest = packages[0];
  const budget = reply.facts.budget;
  const suggested = packages.find((p) => p.slug === reply.suggested);

  if (cheapest && budget !== undefined && budget < cheapest.startingPrice) {
    // Keep the advisor's own words when it already said no; replace them if it offered a package.
    out = {
      ...out,
      suggested: null,
      message: suggested ? belowCheapestMessage(budget, cheapest) : out.message,
    };
  } else if (suggested && budget !== undefined && suggested.startingPrice > budget) {
    const best = bestPackageFor(budget, packages)!;
    out = {
      ...out,
      suggested: best.slug,
      message: `For ${formatNaira(budget)}, ${best.name} is the right fit: ${best.summary.toLowerCase()} It starts from ${formatNaira(best.startingPrice)}, and Melissa confirms your exact quote.`,
    };
  }

  const lastUser = [...input.messages].reverse().find((m) => m.from === "user")?.text ?? "";
  if (asksForDiscount(lastUser) && !ALREADY_REFUSED.test(out.message)) {
    out = { ...out, message: `${NEVER_RULE_REPLY} ${out.message}` };
  }
  return out;
}
