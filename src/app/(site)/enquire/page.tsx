import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { EnquiryForm } from "@/features/enquiry/enquiry-form";
import { getPackages } from "@/lib/packages";
import { isReadiness } from "@/features/enquiry/readiness";
import type { PackageSlug } from "@/lib/types";

export const dynamic = "force-dynamic";

const title = "Tell us about your business";
const description =
  "Share a little about your business. Melissa will get back to you with ideas and your exact quote.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", url: "/enquire", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; ready?: string }>;
}) {
  const { package: chosen, ready } = await searchParams;
  const packages = await getPackages();
  const initial = packages.find((p) => p.slug === chosen)?.slug ?? packages[0]?.slug;

  return (
    <Container className="pt-10 pb-24 sm:pt-16">
      <Link href="/#packages" className="text-body hover:text-blue text-[15px]">
        ← Back to packages
      </Link>
      <EnquiryForm
        packages={packages}
        initialPackage={initial as PackageSlug}
        initialReadiness={isReadiness(ready) ? ready : undefined}
      />
    </Container>
  );
}
