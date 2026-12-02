/**
 * Shared types. Every feature imports from here so the pieces fit when they are merged.
 * Change these only in a PR that Destine reviews, because everyone depends on them.
 */

export type PackageSlug = "starter" | "growth" | "premium";

export type Package = {
  slug: PackageSlug;
  /** Working names until the owner sends hers. */
  name: string;
  summary: string;
  /** Deliverables NEW in this tier. The UI adds "Everything in <lower tier>" itself. */
  includes: string[];
  /** Lowest price in naira. Never shown as a final price: always "Starts from". */
  startingPrice: number;
  /** 1, 2, 3: lowest tier first. */
  sortOrder: number;
};

export type BudgetFlag = "below" | "within" | "above";

export type EnquiryStatus = "new" | "contacted" | "won" | "lost";

/**
 * How ready the client says they are. Drives the colour of the Telegram alert:
 * ready = red (act now), needs_advice = green (call them soon), enquiry = yellow (any time).
 */
export type Readiness = "ready" | "needs_advice" | "enquiry";

export type EnquiryInput = {
  name: string;
  contact: string; // phone, WhatsApp or email
  business: string;
  packageSlug: PackageSlug;
  budget: number; // naira
  message: string;
  readiness: Readiness;
};

export type Enquiry = EnquiryInput & {
  id: number;
  budgetFlag: BudgetFlag;
  status: EnquiryStatus;
  createdAt: string; // ISO date
};

export type AdvisorInput = {
  budget: number;
  businessSize?: "solo" | "small" | "growing" | "established";
  businessType: string;
};

export type AdvisorReply = {
  suggested: PackageSlug | null; // null when the budget is below every package
  message: string;
  source: "ai" | "fallback";
};
