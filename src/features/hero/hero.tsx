import Image from "next/image";
import { Reveal, SplitHeading } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";
import { Sticker } from "./sticker";

/**
 * Two panels with plenty of air: the headline on soft grey, and the photo on orange.
 * Introduce, don't explain. The sections below do the explaining.
 */
export function Hero() {
  return (
    <section id="top">
      <Container className="grid gap-3 lg:h-[min(780px,calc(100svh-96px))] lg:min-h-[640px] lg:grid-cols-2 lg:gap-4">
        <div className="bg-mist rounded-media flex flex-col justify-center px-6 py-14 sm:px-12 sm:py-20 lg:px-[72px]">
          <SplitHeading
            as="h1"
            onLoad
            delay={0.1}
            text="Your business, beautifully branded."
            className="text-[46px] leading-none sm:text-[72px] xl:text-[88px]"
          />
          <Reveal delay={0.3}>
            <p className="text-muted mt-6 max-w-[28ch] text-base leading-normal sm:mt-7 sm:text-[19px]">
              Logos, print and social designs that make customers trust you on sight.
            </p>
            <ButtonLink href="/#packages" variant="dark" className="mt-8 sm:mt-10">
              See the packages
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal
          y={24}
          delay={0.15}
          className="rounded-media bg-orange relative h-[400px] overflow-hidden sm:h-[520px] lg:h-full"
        >
          <Image
            src="/photos/hand-cards.jpg"
            alt="A hand holding a fan of navy and white business cards against orange"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <Sticker className="absolute top-6 right-6 size-16 rotate-12 sm:top-16 sm:right-16 sm:size-24" />
        </Reveal>
      </Container>
    </section>
  );
}
