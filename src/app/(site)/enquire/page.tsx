import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { EnquiryForm } from "@/features/enquiry/enquiry-form";
import { getPackages } from "@/lib/packages";
import type { PackageSlug } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Tell Melissa Branded about your project and budget. She replies with an exact quote.",
};

export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const { package: chosen } = await searchParams;
  const packages = await getPackages();
  const initial = packages.find((p) => p.slug === chosen)?.slug ?? packages[0]?.slug;

  return (
    <section className="py-16">
      <Container className="max-w-2xl">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Start your enquiry</h1>
        <p className="text-muted mt-3">
          Tell us about your business and your budget. Melissa will reply with an exact quote.
        </p>
        <EnquiryForm packages={packages} initialPackage={initial as PackageSlug} />
      </Container>
    </section>
  );
}
