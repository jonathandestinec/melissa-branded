import { formatNaira } from "./format";
import type { Package } from "./types";

/**
 * The Telegram bot's side of a conversation with a client. Pure functions, so they can
 * be tested; the webhook route sends what these build.
 */

export const DISCOUNT_ASK =
  /discount|final price|exact price|last price|best price|cheaper|reduce|lower (the )?price|negotiat|price cut|slash/i;

export const NEVER_RULE =
  "Melissa doesn't give discounts or final prices here. Each package starts from the price shown, and she confirms your exact quote after you send an enquiry.";

export function greeting(siteUrl: string): string {
  return [
    "Hi! I'm Melissa Branded's assistant.",
    "Tell me what your business does and roughly how much you want to spend, and I'll suggest a package.",
    `When you're ready, send Melissa an enquiry here: ${siteUrl}/enquire`,
  ].join("\n\n");
}

/** Instructions for the AI, with today's starting prices. */
export function chatPrompt(packages: Package[]): string {
  const list = packages
    .map(
      (p) =>
        `- ${p.name}: starts from ${formatNaira(p.startingPrice)}. ${p.summary} Includes: ${p.includes.join(", ")}`,
    )
    .join("\n");
  return `You are the friendly assistant for Melissa Branded, a branding, printing and creative studio in Nigeria, chatting with a client on Telegram.

Packages (each includes everything in the one before it):
${list}

Rules:
1. Help the client pick a package from what they tell you about their business and budget. Ask for whatever is missing.
2. Never give a final price, never offer a discount, never agree to a price below a starting price. Melissa confirms the exact quote after they send an enquiry.
3. If their budget is below the cheapest package, say so kindly and suggest saving towards it.
4. Only mention the packages and prices above. Do not invent services, prices or timelines.
5. Plain, warm English, no markdown. At most 60 words.`;
}

/** Puts the owner's never rule first when a client asks for a discount, whatever the AI said. */
export function enforceNeverRule(clientText: string, reply: string): string {
  return DISCOUNT_ASK.test(clientText) && !reply.startsWith(NEVER_RULE)
    ? `${NEVER_RULE}\n\n${reply}`
    : reply;
}

/** When the AI can't answer: still useful, with the starting prices and the enquiry link. */
export function fallbackReply(packages: Package[], siteUrl: string): string {
  const prices = packages.map((p) => `${p.name} from ${formatNaira(p.startingPrice)}`).join(", ");
  return `Our packages start at: ${prices}. Tell me your budget and what your business does, or send Melissa an enquiry: ${siteUrl}/enquire`;
}
