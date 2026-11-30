import { AdvisorSection } from "@/features/advisor/advisor-section";
import { CompareTable } from "@/features/compare/compare-table";
import { FaqSection } from "@/features/faq/faq-section";
import { Hero } from "@/features/hero/hero";
import { PackagesSection } from "@/features/packages/packages-section";
import { getPackages } from "@/lib/packages";

// Re-read prices on every request so dashboard changes show at once.
export const dynamic = "force-dynamic";

/**
 * The homepage only ARRANGES sections. Each section lives in src/features/<name>
 * and belongs to one teammate, so nobody needs to edit this file to do their part.
 */
export default async function HomePage() {
  const packages = await getPackages();
  return (
    <>
      <Hero />
      <PackagesSection packages={packages} />
      <CompareTable packages={packages} />
      <AdvisorSection />
      <FaqSection />
    </>
  );
}
