import type { AdvisorFacts, BusinessSize } from "@/lib/types";

/**
 * Hands what the client told the advisor to the enquiry form. Kept in sessionStorage
 * (not the URL) so a phone number or email never ends up in links or browser history.
 */
const KEY = "advisor-prefill";

export type Prefill = {
  name?: string;
  contact?: string;
  business?: string;
  budget?: number;
  message?: string;
};

export type PrefillField = keyof Prefill | "packageSlug" | "readiness";

const SIZE_LABEL: Record<BusinessSize, string> = {
  solo: "just me",
  small: "small team",
  growing: "growing fast",
  established: "established",
};

/** The "What do you need?" note, written from the chat in plain lines. */
export function prefillMessage(f: AdvisorFacts): string | undefined {
  const lines = [
    f.needs && `Need: ${f.needs}`,
    f.businessType &&
      `Business: ${f.businessType}${f.businessSize ? ` (${SIZE_LABEL[f.businessSize]})` : ""}`,
    f.timeline && `Timeline: ${f.timeline}`,
  ].filter(Boolean);
  return lines.length ? lines.join("\n") : undefined;
}

export function savePrefill(f: AdvisorFacts) {
  const data: Prefill = {
    name: f.name,
    contact: f.contact,
    business: f.business,
    budget: f.budget,
    message: prefillMessage(f),
  };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

export function readPrefill(): Prefill | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Prefill) : null;
  } catch {
    return null;
  }
}

export function clearPrefill() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
}
