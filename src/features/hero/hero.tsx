import { ButtonLink, Container } from "@/components/ui";

// Owner: Destine + design team. Top line must say what the business does.
// TODO(design): real photo (credited) or brand visual, final headline.
export function Hero() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <p className="text-orange mb-3 text-sm font-semibold tracking-wide uppercase">
          Branding · Printing · Creative solutions
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold sm:text-6xl">
          Know what your brand needs, and what it starts from.
        </h1>
        <p className="text-muted mt-6 max-w-2xl text-lg">
          Three clear packages, honest starting prices, and a quick advisor that matches your budget
          before you enquire.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#packages">See packages</ButtonLink>
          <ButtonLink href="/#advisor" variant="secondary">
            Find my package
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
