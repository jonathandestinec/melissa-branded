import type { Metadata } from "next";
import Link from "next/link";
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

/** The enquiry card floats over ferns moving in the wind: calm, no pressure. */
export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; ready?: string; from?: string }>;
}) {
  const { package: chosen, ready, from } = await searchParams;
  const packages = await getPackages();
  const initial = packages.find((p) => p.slug === chosen)?.slug ?? packages[0]?.slug;

  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-[#10200f]">
      <video
        src="/video/fern.mp4"
        poster="/video/fern-still.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="fixed inset-0 -z-10 h-full w-full object-cover brightness-[.85] saturate-[.9]"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_50%,rgb(8_16_8/0),rgb(8_16_8/.5))]"
      />

      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-4 pt-24 pb-16 sm:px-10 sm:pt-28 lg:grid lg:grid-cols-[1fr_520px_1fr] lg:items-start lg:gap-10 lg:pt-32 lg:pb-20">
        <div className="mb-6 flex w-full max-w-[520px] items-center justify-between lg:sticky lg:top-32 lg:mb-0 lg:max-w-none lg:flex-col lg:items-start lg:gap-3">
          <p className="font-mono text-[12px] tracking-[0.14em] text-white/80 uppercase sm:text-[14px]">
            Enquire
          </p>
          <Link href="/#packages" className="text-[15px] text-white/75 hover:text-white">
            ← Back to packages
          </Link>
        </div>
        <EnquiryForm
          packages={packages}
          initialPackage={initial as PackageSlug}
          initialReadiness={isReadiness(ready) ? ready : undefined}
          fromAdvisor={from === "advisor"}
        />
        <p className="mt-8 max-w-[300px] text-center text-[17px] leading-[1.45] text-white/78 lg:sticky lg:top-[calc(100dvh-140px)] lg:mt-0 lg:justify-self-end lg:text-right">
          Take your time. No pressure, no hard sell.
        </p>
      </div>
    </div>
  );
}
