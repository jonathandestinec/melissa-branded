import "server-only";
import { formatNaira } from "./format";
import type { BudgetFlag, EnquiryInput, Package, Readiness } from "./types";

const SEND_TIMEOUT_MS = 5000;

/** Longest customer message shown in the alert, so it stays readable on a phone. */
export const MAX_MESSAGE_LENGTH = 300;

/**
 * Owner: workstream D (Telegram alert). See src/features/enquiry/README.md, section D.
 *
 * Sends Melissa a message for every new enquiry. Needs TELEGRAM_BOT_TOKEN and
 * TELEGRAM_CHAT_ID (server-only env vars, never NEXT_PUBLIC_). If they are missing
 * it logs instead, so nobody needs the bot to work on the site.
 *
 * It never throws: a failed or slow alert must not stop the enquiry from saving.
 */
export async function sendEnquiryAlert(
  enquiry: EnquiryInput,
  pkg: Package,
  flag: BudgetFlag,
): Promise<boolean> {
  const text = buildAlertText(enquiry, pkg, flag);
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.info("[telegram] not configured, alert would be:\n" + text);
    return false;
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      // A slow Telegram must not hold up the enquiry response.
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!res.ok) console.error("[telegram] send failed", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[telegram] send failed", err);
    return false;
  }
}

// Short enough to fit on the first line of a lock-screen notification.
const flagWords: Record<BudgetFlag, string> = {
  below: "BELOW starting price",
  within: "budget fits",
  above: "budget above range",
};

// Telegram can't colour text, so a coloured circle leads the alert:
// red = ready to pay now, green = has the budget but needs advice (call soon),
// yellow = just enquiring (reply any time).
const readinessWords: Record<Readiness, string> = {
  ready: "🔴 READY TO PAY",
  needs_advice: "🟢 NEEDS ADVICE, CALL SOON",
  enquiry: "🟡 Enquiry",
};

/**
 * Plain text only, no markdown, so customer text can't break the message formatting.
 * The first two lines are what Melissa sees on her lock screen:
 *   🔴 READY TO PAY · Growth · budget fits
 *   Budget ₦160,000 · starts from ₦150,000
 */
export function buildAlertText(e: EnquiryInput, pkg: Package, flag: BudgetFlag): string {
  const lines = [
    `${readinessWords[e.readiness] ?? readinessWords.enquiry} · ${pkg.name} · ${flagWords[flag]}`,
    `Budget ${formatNaira(e.budget)} · starts from ${formatNaira(pkg.startingPrice)}`,
    "",
    `Name: ${e.name.trim()}`,
    `Business: ${e.business.trim() || "not given"}`,
    `Contact: ${e.contact.trim()}`,
  ];
  const message = shorten(e.message.trim(), MAX_MESSAGE_LENGTH);
  if (message) lines.push("", message);
  return lines.join("\n");
}

function shorten(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).trimEnd() + "…";
}
