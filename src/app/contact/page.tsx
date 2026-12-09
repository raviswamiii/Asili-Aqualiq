import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { ContactInfoSection } from "@/components/sections/contact/ContactInfoSection";
import { ContactClosingSection } from "@/components/sections/contact/ContactClosingSection";

export const metadata: Metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactInfoSection />
      <ContactClosingSection />
    </>
  );
}
