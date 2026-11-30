import Image from "next/image";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";

const steps = [
  { title: "Pick a package", line: "Or ask us to suggest one." },
  { title: "Tell Melissa about your business", line: "It takes a minute." },
  { title: "Get your quote, then your brand", line: "Designed and printed." },
];

/** Three steps beside one photo of a happy client. */
export function HowItWorksSection() {
  return (
    <section id="how" className="scroll-mt-20 pt-24 sm:pt-40">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-4">
        <Reveal
          y={32}
          className="rounded-media relative h-[300px] overflow-hidden sm:h-[480px] lg:h-[680px]"
        >
          <Image
            src="/photos/client-shop.jpg"
            alt="A bakery owner outside her shop, holding her new sign and branded bags"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[68%_50%]"
          />
        </Reveal>
        <div className="flex flex-col justify-center lg:px-[72px]">
          <SplitHeading text="How it works" className="text-[34px] leading-none sm:text-[56px]" />
          <Stagger as="ul" className="mt-8 flex flex-col gap-6 sm:mt-12 sm:gap-9">
            {steps.map((s, i) => (
              <StaggerItem as="li" key={s.title} className="flex items-baseline gap-5">
                <span className="text-orange font-bold tabular-nums sm:text-lg">0{i + 1}</span>
                <div>
                  <p className="text-[17px] font-semibold sm:text-[19px]">{s.title}</p>
                  <p className="text-muted mt-1.5">{s.line}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2}>
            <ButtonLink href="/enquire" variant="dark" className="mt-10 sm:mt-12">
              Start an enquiry
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
