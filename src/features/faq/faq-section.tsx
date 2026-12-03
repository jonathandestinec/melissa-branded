import { SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { Container, Label } from "@/components/ui";
import { faqs } from "./faqs";

// Owner: Destine (workstream B). Answers are drafts in faqs.ts: check them with Melissa.
export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 pt-24 sm:pt-[140px]">
      <Container className="flex flex-col gap-10 lg:flex-row lg:gap-16">
        <div className="flex-1">
          <Label className="mb-4">Questions</Label>
          <SplitHeading
            text="Questions people ask"
            className="text-[34px] leading-[1.1] sm:text-5xl"
          />
        </div>
        <Stagger className="flex min-w-0 flex-col gap-2.5 lg:w-[720px] lg:flex-none">
          {faqs.map((f, i) => (
            <StaggerItem key={f.q}>
              <details
                open={i === 0}
                className="group bg-mist rounded-card px-6 py-5 transition-colors duration-300 hover:bg-[#f1efea]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="relative flex size-8 flex-none items-center justify-center rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
                  >
                    {/* A plus whose vertical bar folds away into a minus. */}
                    <span className="bg-navy absolute h-[1.6px] w-3 rounded-full" />
                    <span className="bg-navy absolute h-3 w-[1.6px] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="text-body mt-3 max-w-[620px] leading-relaxed">{f.a}</p>
              </details>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
