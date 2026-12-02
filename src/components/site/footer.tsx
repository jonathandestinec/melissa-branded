import { Container } from "@/components/ui";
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
  const links = [
    chat?.name === "Telegram" && { label: "Telegram", value: chat.handle, href: chat.href },
    chat?.name === "WhatsApp" &&
      c.whatsapp && {
        label: "WhatsApp",
        value: localNumber(c.whatsapp),
        href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`,
      },
    c.phone && { label: "Call", value: localNumber(c.phone), href: `tel:${c.phone}` },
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

  return (
    <footer id="contact" className="pt-16 pb-10">
      <Container>
        <div className="flex flex-col gap-6 text-[15px] sm:flex-row sm:flex-wrap sm:justify-between">
          <span className="font-semibold">{site.name}</span>
          {links.length > 0 && (
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {links.map((l) => (
                <li key={l.label}>
                  <span className="text-muted mr-2">{l.label}</span>
                  <a
                    href={l.href}
                    className="text-navy hover:text-blue underline-offset-4 hover:underline"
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
        </div>
        <p className="text-muted mt-10 max-w-3xl font-mono text-[11px] leading-relaxed">
          Prices are starting prices. Melissa confirms your final quote.
        </p>
      </Container>
    </footer>
  );
}
