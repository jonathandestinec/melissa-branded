/**
 * Site-wide facts. Change them here, not in components.
 * Owner: Destine (scaffold).
 */
export const site = {
  name: "Melissa Branded",
  tagline: "Branding, printing and creative solutions",
  description:
    "Melissa Branded designs logos, print and social media that help businesses of every size look professional. Simple packages with clear starting prices.",
  // Live URL for share previews. On Vercel it falls back to the production domain
  // automatically; set NEXT_PUBLIC_SITE_URL to override (e.g. a custom domain).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "en_NG",
  currency: "NGN",
  contact: {
    // Numbers in international format; the footer shows them in local format.
    phone: "+2348153893502",
    whatsapp: "+2347044718284",
    // The Telegram bot's username, without @ (set NEXT_PUBLIC_TELEGRAM_BOT in Vercel).
    // While it is set, "chat with us" buttons open the bot instead of WhatsApp.
    telegram: process.env.NEXT_PUBLIC_TELEGRAM_BOT?.replace(/^@/, "") ?? "",
    email: "",
    instagram: "",
    tiktok: "melissabranded_printing",
    location: "",
  },
} as const;

export const nav = [
  { href: "/#packages", label: "Packages" },
  { href: "/#work", label: "Our work" },
  { href: "/#process", label: "How it works" },
  { href: "/#faq", label: "Questions" },
] as const;

/** Where "chat with us" goes: the Telegram bot while it is set up, else WhatsApp. */
export function chatChannel(): {
  name: "Telegram" | "WhatsApp";
  href: string;
  handle: string;
} | null {
  const c = site.contact;
  if (c.telegram) {
    return { name: "Telegram", href: `https://t.me/${c.telegram}`, handle: `@${c.telegram}` };
  }
  if (c.whatsapp) {
    return {
      name: "WhatsApp",
      href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`,
      handle: c.whatsapp,
    };
  }
  return null;
}
