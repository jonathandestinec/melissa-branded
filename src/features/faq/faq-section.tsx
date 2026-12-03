import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { faqs } from "./faqs";

// Owner: Destine (workstream B). Questions and answers live in faqs.ts.
export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-[140px]">
      <div className="mx-auto flex max-w-[1312px] flex-col gap-10 lg:flex-row lg:gap-16">
        <Reveal className="flex-1">
          <p className="font-mono text-[12px] tracking-[0.14em] text-white/50 uppercase">FAQ</p>
          <h2 className="mt-4 text-[36px] leading-[1.04] sm:text-[48px] lg:text-[56px]">
            Questions
            <br />
            people ask
          </h2>
        </Reveal>
        <Stagger className="flex min-w-0 flex-1 flex-col gap-2.5 xl:w-[720px] xl:flex-none">
          {faqs.map((f, i) => (
            <StaggerItem key={f.q}>
              <details
                open={i === 0}
                className="group rounded-[20px] bg-white/[.06] px-5 py-5 ring-1 ring-white/8 transition-colors duration-300 hover:bg-white/[.09] sm:px-6"
              >
                <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium sm:text-[17px] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="relative flex size-8 flex-none items-center justify-center rounded-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
                  >
                    {/* A plus whose vertical bar folds away into a minus. */}
                    <span className="absolute h-[1.6px] w-3 rounded-full bg-white" />
                    <span className="absolute h-3 w-[1.6px] rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="mt-3 max-w-[620px] leading-relaxed text-white/66">{f.a}</p>
              </details>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
