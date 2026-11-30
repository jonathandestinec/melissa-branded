import Image from "next/image";
import { Reveal, SplitHeading } from "@/components/motion";
import { Container } from "@/components/ui";

/** Who's behind it, in one line, beside one photo. */
export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 pt-24 sm:pt-40">
      <Container className="grid gap-3 lg:grid-cols-2 lg:gap-4">
        <div className="bg-mist rounded-media order-2 flex flex-col justify-center px-6 py-12 sm:px-12 lg:order-1 lg:px-[72px]">
          <SplitHeading text="Meet Melissa" className="text-[34px] leading-none sm:text-[56px]" />
          <Reveal
            as="p"
            delay={0.15}
            className="text-muted mt-5 max-w-[34ch] text-base leading-relaxed sm:mt-6 sm:text-lg"
          >
            She designs every brand herself and sees it through to print, so what you approve is
            what you get.
          </Reveal>
        </div>
        <Reveal
          y={32}
          className="rounded-media relative order-1 h-[280px] overflow-hidden sm:h-[460px] lg:order-2 lg:h-[620px]"
        >
          <Image
            src="/photos/studio.jpg"
            alt="A designer at her desk, sorting navy and orange colour swatches"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[35%_50%]"
          />
        </Reveal>
      </Container>
    </section>
  );
}
