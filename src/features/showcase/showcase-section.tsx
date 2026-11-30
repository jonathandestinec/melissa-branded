import Image from "next/image";
import { Reveal } from "@/components/motion";
import { Section } from "@/components/ui";

/** One idea: everything a customer sees matches. Shown with one wide photo. */
export function ShowcaseSection() {
  return (
    <Section
      title="One look, everywhere customers see you."
      aside={
        <Reveal
          as="p"
          delay={0.15}
          className="text-muted max-w-[34ch] text-[17px] leading-relaxed sm:text-lg"
        >
          Signs, cards, bags and socials, all designed to match, so customers remember you.
        </Reveal>
      }
    >
      <Reveal
        y={32}
        className="rounded-media relative mt-10 h-[260px] overflow-hidden sm:mt-14 sm:h-[460px] lg:h-[640px]"
      >
        <Image
          src="/photos/flatlay.jpg"
          alt="Matching flyers, business cards, a paper bag and stickers for a bakery, laid out on orange"
          fill
          sizes="(min-width: 1440px) 1312px, 100vw"
          className="object-cover"
        />
      </Reveal>
    </Section>
  );
}
