import type { AdvisorFacts, BusinessSize, Readiness } from "../../lib/types";

const SIZES: BusinessSize[] = ["solo", "small", "growing", "established"];
const READINESS: Readiness[] = ["ready", "needs_advice", "enquiry"];

const text = (v: unknown, max: number) => {
  if (typeof v !== "string") return undefined;
  const t = v.replace(/\s+/g, " ").trim();
  return t && !/^(null|none|unknown|n\/a|not given)$/i.test(t) ? t.slice(0, max) : undefined;
};

/**
 * Turns a naira amount the way people type it into a number:
 * "150k", "₦150,000", "1.5m", "200 thousand", "2 million naira".
 * Returns undefined when the text has no clear amount (so "2 weeks" is not a budget).
 */
export function parseNaira(input: string): number | undefined {
  const s = input.toLowerCase().replace(/,/g, "");
  const m = s.match(/(?:₦|ngn|n)?\s*(\d+(?:\.\d+)?)\s*(k|m|thousand|million)?\b/g);
  if (!m) return undefined;
  let best: number | undefined;
  for (const raw of m) {
    const p = raw.match(/(\d+(?:\.\d+)?)\s*(k|m|thousand|million)?/);
    if (!p) continue;
    const n = Number(p[1]);
    const unit = p[2];
    const value =
      unit === "k" || unit === "thousand"
        ? n * 1_000
        : unit === "m" || unit === "million"
          ? n * 1_000_000
          : n;
    // A bare number only counts as money when it is big enough to be naira.
    if (!unit && value < 1_000) continue;
    best = Math.round(value);
  }
  return best && best <= 100_000_000 ? best : undefined;
}

/** Keeps only well-formed facts from the model's JSON, so nothing odd reaches the form. */
export function cleanFacts(raw: unknown): AdvisorFacts {
  if (!raw || typeof raw !== "object") return {};
  const r = raw as Record<string, unknown>;
  const out: AdvisorFacts = {};

  const name = text(r.name, 100);
  if (name) out.name = name;
  const contact = text(r.contact, 120);
  if (contact && /\d{7,}|@/.test(contact.replace(/[\s()-]/g, ""))) out.contact = contact;
  const business = text(r.business, 120);
  if (business) out.business = business;
  const businessType = text(r.businessType, 80);
  if (businessType) out.businessType = businessType;
  if (SIZES.includes(r.businessSize as BusinessSize))
    out.businessSize = r.businessSize as BusinessSize;
  const budget =
    typeof r.budget === "number" ? Math.round(r.budget) : parseNaira(String(r.budget ?? ""));
  if (budget && budget > 0 && budget <= 100_000_000) out.budget = budget;
  const needs = text(r.needs, 300);
  if (needs) out.needs = needs;
  const timeline = text(r.timeline, 80);
  if (timeline) out.timeline = timeline;
  if (READINESS.includes(r.readiness as Readiness)) out.readiness = r.readiness as Readiness;
  return out;
}

/** Newer facts win, but a fact the advisor forgot this turn is kept from before. */
export function mergeFacts(prev: AdvisorFacts, next: AdvisorFacts): AdvisorFacts {
  const out: AdvisorFacts = { ...prev };
  for (const [k, v] of Object.entries(next)) {
    if (v !== undefined && v !== null && v !== "") (out as Record<string, unknown>)[k] = v;
  }
  return out;
}
