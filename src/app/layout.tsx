import type { Metadata, Viewport } from "next";
import { Geist_Mono, Host_Grotesk, Source_Serif_4, Unbounded } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { site } from "@/lib/site";
import "./globals.css";

// Approved type: Source Serif 4 for headlines, Host Grotesk for everything else,
// Geist Mono for tiny caps labels. Change fonts here only.
const heading = Source_Serif_4({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
});
const body = Host_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const label = Geist_Mono({ variable: "--font-label", subsets: ["latin"] });
// Unbounded is only for the OUR WORKs wordmark and work titles.
const works = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  // The share image comes from src/app/opengraph-image.tsx and twitter-image.tsx,
  // which Next.js adds to every page automatically. Pages that set their own
  // title/description keep it.
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables go on <html> so the @theme tokens on :root can read them.
    <html
      lang="en"
      className={`${body.variable} ${heading.variable} ${label.variable} ${works.variable}`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
