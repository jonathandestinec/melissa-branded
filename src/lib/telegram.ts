import "server-only";
import { formatNaira } from "./format";
import type { BudgetFlag, EnquiryInput, Package } from "./types";

/**
 * Owner: workstream D (Telegram alert). See src/features/enquiry/README.md, section D.
 *
 * Sends Melissa a message for every new enquiry. Needs TELEGRAM_BOT_TOKEN and
 * TELEGRAM_CHAT_ID (server-only env vars, never NEXT_PUBLIC_). If they are missing
 * it logs instead, so nobody needs the bot to work on the site.
 *
 * It never throws: a failed alert must not stop the enquiry from saving.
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
    });
    if (!res.ok) console.error("[telegram] send failed", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[telegram] send failed", err);
    return false;
  }
}

const flagLine: Record<BudgetFlag, string> = {
  below: "🔴 BELOW the starting price",
  within: "🟢 Within range",
  above: "🔵 Above range (could fit a bigger package)",
};

// TODO(D): make this read well on a phone lock screen. Plain text only, no markdown, so
// customer text can't break the message formatting.
export function buildAlertText(e: EnquiryInput, pkg: Package, flag: BudgetFlag): string {
  return [
    `New enquiry: ${pkg.name}`,
    `${flagLine[flag]}`,
    `Budget: ${formatNaira(e.budget)} (starts from ${formatNaira(pkg.startingPrice)})`,
    "",
    `Name: ${e.name}`,
    `Business: ${e.business || "not given"}`,
    `Contact: ${e.contact}`,
    e.message ? `\n${e.message}` : "",
  ]
    .join("\n")
    .trim();
}
