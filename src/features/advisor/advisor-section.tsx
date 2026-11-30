import { Container } from "@/components/ui";
import type { Package } from "@/lib/types";
import { AdvisorWidget } from "./advisor-widget";

// Owner: Destine (workstream E). See README.md in this folder.
export function AdvisorSection({ packages }: { packages: Package[] }) {
  return (
    <section id="advisor" className="scroll-mt-20 pt-24 sm:pt-[140px]">
      <Container>
        <AdvisorWidget packages={packages} />
      </Container>
    </section>
  );
}
