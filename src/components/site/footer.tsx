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
          {contacts.length > 0 && <span className="text-body">{contacts.join(" · ")}</span>}
        </div>
        <p className="text-muted mt-10 max-w-3xl font-mono text-[11px] leading-relaxed">
          Prices are starting prices. Melissa confirms your final quote. Photos: Pexels.
        </p>
      </Container>
    </footer>
  );
}
