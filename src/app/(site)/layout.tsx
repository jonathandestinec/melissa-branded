import type { Viewport } from "next";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export const viewport: Viewport = { themeColor: "#0b0b0c" };

/** Public pages: dark ground, header + footer. The admin area has its own layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
