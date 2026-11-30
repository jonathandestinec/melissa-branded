import { AboutSection } from "@/features/about/about-section";
import { AdvisorSection } from "@/features/advisor/advisor-section";
import { ClosingCta } from "@/features/closing/closing-cta";
import { FaqSection } from "@/features/faq/faq-section";
import { Hero } from "@/features/hero/hero";
import { HowItWorksSection } from "@/features/how-it-works/how-it-works-section";
import { PackagesSection } from "@/features/packages/packages-section";
import { ShowcaseSection } from "@/features/showcase/showcase-section";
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
      <Hero />
      <ShowcaseSection />
      <PackagesSection packages={packages} />
      <HowItWorksSection />
      <AboutSection />
      <AdvisorSection packages={packages} />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
