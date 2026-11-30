import { Section } from "@/components/ui";
import { AdvisorWidget } from "./advisor-widget";

// Owner: workstream E (AI advisor). See README.md in this folder.
export function AdvisorSection() {
  return (
    <Section
      id="advisor"
      tone="navy"
      eyebrow="Package advisor"
      title="Not sure which package fits?"
      intro="Answer three quick questions and we'll suggest a package for your budget."
    >
      <AdvisorWidget />
    </Section>
  );
}
