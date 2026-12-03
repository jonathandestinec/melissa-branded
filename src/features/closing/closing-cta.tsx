import Image from "next/image";
import { Reveal, SplitHeading } from "@/components/motion";
import { chatChannel } from "@/lib/site";
import { ButtonLink, Container, Grain, Label } from "@/components/ui";
import { site } from "@/lib/site";

/** Closing block: one headline, one line, one button, and a photo with a chat pill (Telegram, or WhatsApp). */
export function ClosingCta() {
  const chat = chatChannel();
  return (
    <section className="pt-24 sm:pt-[140px]">
      <Container>
        <Reveal
          y={40}
          className="bg-teal rounded-media flex flex-col gap-12 p-6 text-white sm:p-16 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="min-w-0 flex-1">
            <Label className="mb-5 text-white/60">Get in touch</Label>
            <SplitHeading
              text="Let’s build your brand."
              className="max-w-[520px] text-[34px] leading-[1.05] text-white sm:text-[56px]"
            />
            <p className="mt-4 max-w-[34ch] text-[17px] text-white/75">
              Tell Melissa about your business, and she’ll take it from there.
            </p>
            <ButtonLink href="/enquire" className="mt-8">
              Start an enquiry
            </ButtonLink>
          </div>

          <div className="group relative h-[280px] [transform:translateZ(0)] overflow-hidden rounded-3xl sm:h-[320px] lg:w-[400px] lg:flex-none">
            <Image
              src="/work/hoodie-mockup.jpg"
              alt="Black hoodie with a white crown and lettering design on the back"
              fill
              sizes="400px"
              className="photo-grade object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
            <Grain />
            <a
              href={chat ? chat.href : "/enquire"}
              {...(chat ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-navy rounded-pill hover:bg-mist absolute bottom-4 left-4 flex min-h-11 items-center gap-2 bg-white px-4 text-sm font-medium transition-colors duration-300"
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
              {chat ? `Or chat on ${chat.name}` : "Or send a message"}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
