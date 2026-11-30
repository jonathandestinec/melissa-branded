import { Section } from "@/components/ui";
import { faqs } from "./faqs";

// Owner: workstream B (FAQ, contact, footer). See README.md in this folder.
export function FaqSection() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions clients ask">
      <div className="divide-line border-line max-w-3xl divide-y border-y">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="text-navy cursor-pointer list-none font-semibold">{f.q}</summary>
            <p className="text-muted mt-2">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
