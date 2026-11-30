import { Container } from "@/components/ui";
import { faqs } from "./faqs";

// Owner: Destine (workstream B). Answers are drafts in faqs.ts: check them with Melissa.
export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 pt-24 sm:pt-[140px]">
      <Container className="flex flex-col gap-10 lg:flex-row lg:gap-16">
        <h2 className="flex-1 text-[34px] leading-[1.1] sm:text-5xl">Questions, answered</h2>
        <div className="flex min-w-0 flex-col gap-2.5 lg:w-[760px] lg:flex-none">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group bg-mist rounded-card px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex size-8 flex-none items-center justify-center rounded-full bg-white text-lg"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="text-body mt-3 max-w-[620px] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
