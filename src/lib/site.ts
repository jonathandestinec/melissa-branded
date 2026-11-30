/**
 * Site-wide facts. Change them here, not in components.
 * Owner: Destine (scaffold). Fill in real contact details when Melissa sends them.
 */
export const site = {
  name: "Melissa Branded",
  tagline: "Branding, printing and creative solutions",
  description:
    "See what your brand needs and what it starts from. Three clear branding packages, an advisor that matches your budget, and a quick enquiry straight to the studio.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the live URL exists.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_NG",
  currency: "NGN",
  contact: {
    // TODO(contact): real details from the owner.
    phone: "",
    whatsapp: "",
    email: "",
    instagram: "",
    location: "",
  },
} as const;

export const nav = [
  { href: "/#packages", label: "Packages" },
  { href: "/#compare", label: "Compare" },
  { href: "/#advisor", label: "Find my package" },
  { href: "/#faq", label: "FAQ" },
] as const;
