import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { nav, site } from "@/lib/site";
import { Mark } from "./mark";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="bg-paper/90 sticky top-0 z-40 backdrop-blur">
      <Container className="relative flex h-[72px] items-center gap-10">
        <Link
          href="/"
          className="text-navy flex items-center gap-2.5 text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          <Mark />
          {site.name}
        </Link>
        <nav aria-label="Main" className="text-navy hidden flex-1 gap-8 text-[15px] md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-blue">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ButtonLink href="/enquire">Enquire</ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
