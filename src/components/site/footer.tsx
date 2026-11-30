import { Container } from "@/components/ui";
import { site } from "@/lib/site";

// Owner: workstream B (FAQ, contact and footer). Fill contact details from src/lib/site.ts.
export function Footer() {
  return (
    <footer id="contact" className="bg-navy py-12 text-white/80">
      <Container className="flex flex-col gap-6 sm:flex-row sm:justify-between">
        <div>
          <p className="font-display text-lg font-extrabold text-white">{site.name}</p>
          <p className="mt-1 text-sm">{site.tagline}</p>
        </div>
        <div className="text-sm">
          {/* TODO(contact): phone, WhatsApp, email, Instagram, location */}
          <p>Contact details coming soon.</p>
        </div>
      </Container>
      <Container className="mt-8 text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. Prices shown are starting prices, not final
        quotes.
      </Container>
    </footer>
  );
}
