import { AdvisorSection } from "@/features/advisor/advisor-section";
import { ClosingCta } from "@/features/closing/closing-cta";
import { FaqSection } from "@/features/faq/faq-section";
import { Hero } from "@/features/hero/hero";
import { PackagesSection } from "@/features/packages/packages-section";
import { WorkSection } from "@/features/work/work-section";
import { getPackages } from "@/lib/packages";

// Re-read prices on every request so dashboard changes show at once.
export const dynamic = "force-dynamic";

/**
 * The homepage only ARRANGES sections. Each section lives in src/features/<name>,
 * so nobody needs to edit this file to do their part.
 */
export default async function HomePage() {
  const packages = await getPackages();
  return (
    <>
      <Hero packages={packages} />
      <PackagesSection packages={packages} />
      <WorkSection />
      <AdvisorSection packages={packages} />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
