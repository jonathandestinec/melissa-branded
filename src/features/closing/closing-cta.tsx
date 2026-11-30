import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";
import { Mark } from "@/components/site/mark";
import { packageMedia } from "@/features/packages/media";
import { site } from "@/lib/site";
import type { Package } from "@/lib/types";

const rowLabels = {
  starter: "Logo and business cards",
  growth: "Style guide and social kit",
  premium: "Packaging and print",
} as const;

/** Navy closing block with the Retell-style contact card and package rows. */
export function ClosingCta({ packages }: { packages: Package[] }) {
  const whatsapp: string = site.contact.whatsapp;
  return (
    <section className="pt-24 sm:pt-[140px]">
      <Container>
        <Reveal
          y={40}
          className="bg-navy rounded-media flex flex-col gap-12 p-6 text-white sm:p-16 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="min-w-0 flex-1">
            <SplitHeading
              text="Tell us about your brand"
              className="max-w-[520px] text-[34px] leading-[1.08] text-white sm:text-[52px]"
            />
            <p className="mt-4 max-w-[420px] text-[17px] text-[#c3cad8]">
              Pick a package, share your budget, and Melissa replies with an exact quote.
            </p>
            <ButtonLink href="/enquire" className="mt-8">
              Start an enquiry
            </ButtonLink>
          </div>

          <Stagger
            gap={0.1}
            delay={0.2}
            className="flex min-w-0 flex-col gap-2 lg:w-[400px] lg:flex-none"
          >
            <StaggerItem className="group relative h-[300px] [transform:translateZ(0)] overflow-hidden rounded-3xl">
              <Image
                src="/photos/swatches-desk.jpg"
                alt="Pantone swatches on a designer's desk"
                fill
                sizes="400px"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/35 to-transparent"
              />
              <div className="text-navy rounded-pill absolute top-4 left-4 flex items-center gap-2 bg-white/90 py-1.5 pr-3.5 pl-1.5 text-sm">
                <Mark size={26} />
                <b className="font-semibold">Melissa</b>
                <span className="text-muted">Studio</span>
              </div>
              <p className="absolute right-[18px] bottom-16 left-[18px] text-[15px] leading-snug [text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
                Message the studio about your brand, your budget, or a print job.
              </p>
              <a
                href={whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : "/enquire"}
                className="text-navy rounded-pill absolute bottom-4 left-4 flex items-center gap-2 bg-white px-4 py-2.5 text-sm font-medium"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 13.5l1-3a5.5 5.5 0 1 1 2 2z" />
                </svg>
                {whatsapp ? "Chat on WhatsApp" : "Send a message"}
              </a>
            </StaggerItem>
            {packages.map((p, i) => (
              <StaggerItem key={p.slug}>
                <Link
                  href={`/enquire?package=${p.slug}`}
                  className="group/row text-navy rounded-pill hover:bg-mist flex items-center gap-3 bg-white p-1.5 transition-[background-color,transform] duration-300 hover:translate-x-1"
                  style={{ marginInline: i * 14 }}
                >
                  <Image
                    src={packageMedia[p.slug].src}
                    alt=""
                    width={34}
                    height={34}
                    className="size-[34px] rounded-full object-cover"
                  />
                  <span className="flex-1 text-sm">{rowLabels[p.slug]}</span>
                  <span className="text-muted text-[13px]">{p.name}</span>
                  <span
                    aria-hidden="true"
                    className="bg-mist flex size-[34px] items-center justify-center rounded-full text-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:rotate-90"
                  >
                    +
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </Container>
    </section>
  );
}
