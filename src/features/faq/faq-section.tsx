import { SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { Container } from "@/components/ui";
import { faqs } from "./faqs";

// Owner: Destine (workstream B). Answers are drafts in faqs.ts: check them with Melissa.
export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 pt-24 sm:pt-40">
      <Container className="flex flex-col gap-8 lg:flex-row lg:gap-20">
        <SplitHeading
          text="Questions people ask"
          className="flex-1 text-[34px] leading-[1.02] sm:text-[56px] lg:max-w-[460px]"
        />
        <Stagger className="border-line flex min-w-0 flex-col border-b lg:w-[720px] lg:flex-none">
          {faqs.map((f, i) => (
            <StaggerItem key={f.q}>
              <details open={i === 0} className="group border-line border-t py-6 sm:py-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold sm:text-[19px] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="bg-mist relative flex size-8 flex-none items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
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
