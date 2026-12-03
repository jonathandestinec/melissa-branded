import Image from "next/image";
import Link from "next/link";
import { chatChannel, site } from "@/lib/site";

/** +2347044718284 -> 0704 471 8284 (how people in Nigeria write and dial it). */
function localNumber(intl: string) {
  const d = intl.replace(/\D/g, "").replace(/^234/, "0");
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : intl;
}

// Owner: Destine. Contact details live in src/lib/site.ts.
export function Footer() {
  const c = site.contact;
  const chat = chatChannel();
  const contacts = [
    c.phone && { label: "Call", value: localNumber(c.phone), href: `tel:${c.phone}` },
    chat?.name === "Telegram" && { label: "Telegram", value: chat.handle, href: chat.href },
    c.whatsapp && {
      label: "WhatsApp",
      value: localNumber(c.whatsapp),
      href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`,
    },
    c.email && { label: "Email", value: c.email, href: `mailto:${c.email}` },
    c.tiktok && {
      label: "TikTok",
      value: `@${c.tiktok}`,
      href: `https://www.tiktok.com/@${c.tiktok}`,
    },
    c.instagram && {
      label: "Instagram",
      value: `@${c.instagram}`,
      href: `https://www.instagram.com/${c.instagram}`,
    },
  ].filter((l): l is { label: string; value: string; href: string } => Boolean(l));

  const links = [
    { href: "/#work", label: "Works" },
    { href: "/#packages", label: "Packages" },
    { href: "/enquire", label: "Enquire" },
    { href: "/#faq", label: "FAQ" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <footer id="contact" className="bg-night text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-28 sm:px-10 sm:pb-24 lg:px-16 lg:pb-12">
        <div className="flex flex-col gap-10 border-t border-white/12 pt-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Image
                src="/brand/logo-mark-light.png"
                alt=""
                aria-hidden="true"
                width={34}
                height={22}
              />
              <span className="text-[19px] font-semibold tracking-[-0.02em]">melissa branded</span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/55">
              Branding, printing and creative solutions for businesses of every size.
            </p>
          </div>

          {contacts.length > 0 && (
            <ul className="grid grid-cols-1 gap-x-10 gap-y-4 text-[15px] sm:grid-cols-2">
              {contacts.map((l) => (
                <li key={l.label} className="flex flex-col">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-white/40 uppercase">
                    {l.label}
                  </span>
                  <a
                    href={l.href}
                    className="mt-1 text-white/85 transition-colors hover:text-[#ffd9bf]"
                    {...(l.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.value}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-7 gap-y-3 text-[15px] lg:flex-col"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/60 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-12 font-mono text-[11px] leading-relaxed text-white/40">
          Prices are starting prices. Melissa confirms your final quote. Photos of people are stock,
          shown for mood; every work shown is Melissa&apos;s own.
        </p>
      </div>
    </footer>
  );
}
