import { bestPackageFor } from "../../lib/budget";
import type { AdvisorFacts, AdvisorInput, AdvisorReply, Package } from "../../lib/types";
import { parseNaira } from "./facts";
import { belowCheapestMessage } from "./rules";

const PHONE = /(\+?\d[\d\s-]{8,}\d)/;
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;

/**
 * Rule-based advisor used when the language model is missing, slow or down, so the
 * chat never breaks. It picks up the business and budget from what the client typed.
 * Same never rule as the model: no final prices, no discounts.
 */
export function fallbackAdvice(input: AdvisorInput, packages: Package[]): AdvisorReply {
  const said = input.messages.filter((m) => m.from === "user").map((m) => m.text);
  const facts: AdvisorFacts = {};
  for (const t of said) {
    const amount = parseNaira(t.replace(PHONE, ""));
    if (amount) facts.budget = amount;
    const email = t.match(EMAIL)?.[0];
    const phone = t.match(PHONE)?.[0];
    if (email || phone) facts.contact = (email ?? phone)!.trim();
  }
  const first = said.find((t) => !parseNaira(t) && !EMAIL.test(t) && !PHONE.test(t));
  if (first) facts.businessType = first.slice(0, 80);

  const base = { source: "fallback" as const, facts };
  if (facts.budget === undefined) {
    return {
      ...base,
      suggested: null,
      message: "Thanks. Roughly how much do you want to spend? Type it in naira, like 150,000.",
      quickReplies: packages.map((p) => `${Math.round(p.startingPrice / 1000)}k`),
    };
  }

  const best = bestPackageFor(facts.budget, packages);
  if (!best) {
    return {
      ...base,
      suggested: null,
      message: belowCheapestMessage(facts.budget, packages[0]),
      quickReplies: [],
    };
  }
  return {
    ...base,
    suggested: best.slug,
    message: `${best.name} is a good fit: ${best.summary.toLowerCase()} Open your enquiry when you're ready, and Melissa will send your exact quote.`,
    quickReplies: [],
  };
}
