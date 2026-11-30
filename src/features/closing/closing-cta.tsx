import { Reveal, SplitHeading } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";
import { site } from "@/lib/site";

/** Orange closing card: one headline, one line, one button, and WhatsApp if we have it. */
export function ClosingCta() {
  const whatsapp: string = site.contact.whatsapp;
  return (
    <section className="pt-24 sm:pt-40">
      <Container>
        <Reveal
          y={40}
          className="bg-orange rounded-media flex flex-col items-center px-6 py-20 text-center text-white sm:py-[140px]"
        >
          <SplitHeading
            text="Let’s build your brand."
            className="text-[40px] leading-none text-white sm:text-[80px]"
          />
          <p className="mt-5 max-w-[40ch] text-base text-white/90 sm:mt-6 sm:text-[19px]">
            Tell Melissa about your business, and she’ll take it from there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
            <ButtonLink href="/enquire" variant="dark">
              Start an enquiry
            </ButtonLink>
            {whatsapp && (
              <ButtonLink href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} variant="light">
                Chat on WhatsApp
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
