import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

/** Public pages: header + footer. The admin area has its own layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
