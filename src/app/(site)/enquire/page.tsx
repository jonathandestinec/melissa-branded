import type { Metadata } from "next";
import Link from "next/link";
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
    <Container className="pt-10 pb-24 sm:pt-16">
      <Link href="/#packages" className="text-body hover:text-blue text-[15px]">
        ← Back to packages
      </Link>
      <EnquiryForm packages={packages} initialPackage={initial as PackageSlug} />
    </Container>
  );
}
