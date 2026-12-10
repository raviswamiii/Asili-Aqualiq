import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Big_Shoulders } from "next/font/google";
import { companyData } from "@/data/companyData";
import { buildRootMetadata, htmlLang } from "@/lib/seo";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structuredData";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AgeVerification } from "@/components/layout/AgeVerification";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-display-face",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  // Only the weights the site sets: body 400, labels 500, buttons 600.
  weight: ["400", "500", "600"],
  variable: "--font-body-face",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-accent-face",
  display: "swap",
});

export const metadata: Metadata = buildRootMetadata();

export const viewport: Viewport = {
  themeColor: companyData.theme.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { enableFilmGrain } = companyData.theme.visualSettings;

  return (
    <html
      lang={htmlLang}
      className={`${bigShoulders.variable} ${barlow.variable} ${barlowCondensed.variable} antialiased`}
    >
      <body className="relative min-h-screen flex flex-col bg-paper text-ink selection:bg-crimson/45">
        {enableFilmGrain ? (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20 film-grain-overlay opacity-45"
          />
        ) : null}

        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <SmoothScroll />
        <AgeVerification />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
