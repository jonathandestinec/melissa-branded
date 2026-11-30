import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { nav, site } from "@/lib/site";

// TODO(design): replace the text mark with the logo from public/brand/ when the clean file arrives.
export function Header() {
  return (
    <header className="border-line bg-paper/90 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-navy text-lg font-extrabold">
          {site.name}
        </Link>
        <nav className="text-charcoal hidden items-center gap-6 text-sm font-medium md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-blue">
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/enquire">Enquire</ButtonLink>
      </Container>
    </header>
  );
}
