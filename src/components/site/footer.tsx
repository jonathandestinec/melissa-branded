import { Container } from "@/components/ui";
import { site } from "@/lib/site";

// Owner: Destine. Fill contact details in src/lib/site.ts when Melissa sends them.
export function Footer() {
  const c = site.contact;
  const contacts = [c.phone, c.whatsapp, c.email, c.instagram, c.location].filter(Boolean);
  return (
    <footer id="contact" className="pt-16 pb-10">
      <Container>
        <div className="flex flex-wrap justify-between gap-6 text-[15px]">
          <span className="font-semibold">{site.name}</span>
          <span className="text-body">
            {contacts.length ? contacts.join(" · ") : "Contact details coming soon"}
          </span>
        </div>
        <p className="text-muted mt-10 max-w-3xl font-mono text-[11px] leading-relaxed">
          {site.name} is a branding, printing and creative studio. Prices shown are starting prices,
          not final quotes. Your final quote depends on your project. Photos: Pexels.
        </p>
      </Container>
    </footer>
  );
}
