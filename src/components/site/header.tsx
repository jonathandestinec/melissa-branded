import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { nav, site } from "@/lib/site";
import { Mark } from "./mark";
import { HeaderShell } from "./header-shell";

export function Header() {
  return (
    <HeaderShell>
      <Container className="relative flex h-[72px] items-center gap-5 sm:gap-8">
        <Link
          href="/"
          className="text-navy flex items-center gap-2.5 text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          <Mark />
          {site.name}
        </Link>
        {/* Logo, one link, one action: the page is short enough not to need more. */}
        <nav aria-label="Main" className="text-navy ml-auto hidden gap-8 text-[15px] sm:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-blue relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/enquire" variant="dark" className="ml-auto sm:ml-0">
          Enquire
        </ButtonLink>
      </Container>
    </HeaderShell>
  );
}
