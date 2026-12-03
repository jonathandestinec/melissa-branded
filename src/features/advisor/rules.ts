import { formatNaira } from "../../lib/format";
import type { AdvisorInput, AdvisorReply, Package } from "../../lib/types";
import { fallbackAdvice } from "./fallback";

/** Words that mean the client is asking for a discount or a final price. */
const DISCOUNT_ASK =
  /discount|final price|exact price|last price|best price|cheaper|reduce|lower (the )?price|negotiat|price cut|slash/i;

export const asksForDiscount = (text: string) => DISCOUNT_ASK.test(text);

export const NEVER_RULE_REPLY =
  "Melissa doesn't give discounts or final prices here. Each package starts from the price shown, and she confirms your exact quote after you send an enquiry.";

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
  const suggested = packages.find((p) => p.slug === reply.suggested);

  if (cheapest && input.budget < cheapest.startingPrice) {
    out = {
      suggested: null,
      source: reply.source,
      message: `${formatNaira(input.budget)} is below ${cheapest.name}, which starts from ${formatNaira(cheapest.startingPrice)}: the lowest it can be done for properly. It's worth saving towards ${cheapest.name}, and your brand will be worth the wait.`,
    };
  } else if (suggested && suggested.startingPrice > input.budget) {
    out = fallbackAdvice(input, packages);
  }

  if (asksForDiscount(input.businessType)) {
    out = { ...out, message: `${NEVER_RULE_REPLY} ${out.message}` };
  }
  return out;
}
