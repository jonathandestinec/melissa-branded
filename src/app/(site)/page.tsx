import { AdvisorChat } from "@/features/advisor/advisor-chat";
import { ClosingCta } from "@/features/closing/closing-cta";
import { CommunitySection } from "@/features/community/community-section";
import { FaqSection } from "@/features/faq/faq-section";
import { Hero } from "@/features/hero/hero";
import { IntroLoader } from "@/features/intro/intro-loader";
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
      <IntroLoader />
      <Hero packages={packages} />
      <WorkSection />
      <CommunitySection />
      <PackagesSection packages={packages} />
      <FaqSection />
      <ClosingCta />
      <AdvisorChat packages={packages} />
    </>
  );
}
