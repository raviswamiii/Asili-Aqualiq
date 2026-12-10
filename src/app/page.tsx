import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { BrandIntroSection } from "@/components/sections/home/BrandIntroSection";
import { SignatureCollectionSection } from "@/components/sections/home/SignatureCollectionSection";
import { TastingExperienceSection } from "@/components/sections/home/TastingExperienceSection";
import { ClosingStatementSection } from "@/components/sections/home/ClosingStatementSection";

export const metadata: Metadata = buildPageMetadata("home");

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <SignatureCollectionSection />
      <TastingExperienceSection />
      <ClosingStatementSection />
    </>
  );
}
