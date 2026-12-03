import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui";

/** Melissa's own process, as her Berudah video shows it: picture it, design it, print it, install it. */
const steps = [
  {
    title: "Tell us",
    text: "Share your business, what you need and your budget. Melissa replies with ideas and your exact quote.",
  },
  {
    title: "Design",
    text: "From the picture in your mind to designs on screen. You give feedback until it feels right.",
  },
  {
    title: "Print",
    text: "Your designs are printed: cards, flyers, packaging, banners, wall art and signage.",
  },
  {
    title: "Install",
    text: "Finished pieces are delivered, and put up on site where they need to be.",
  },
];

export function ProcessSection() {
  return (
    <Section
      id="process"
      label="How it works"
      title="From the idea in your head to your walls."
      intro="Every project follows the same four steps, whatever its size."
    >
      <Stagger as="ul" className="border-line mt-12 border-t">
        {steps.map((s, i) => (
          <StaggerItem
            as="li"
            key={s.title}
            className="border-line grid grid-cols-[44px_1fr] gap-x-4 gap-y-1 border-b py-7 sm:grid-cols-[80px_260px_1fr] sm:items-baseline sm:gap-x-8 sm:py-9"
          >
            <span className="text-muted font-mono text-xs">0{i + 1}</span>
            <h3 className="text-[28px] leading-tight sm:text-[34px]">{s.title}</h3>
            <p className="text-body col-start-2 max-w-[52ch] text-[16px] leading-relaxed sm:col-start-3">
              {s.text}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
