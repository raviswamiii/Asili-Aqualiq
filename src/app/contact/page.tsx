import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { ContactInfoSection } from "@/components/sections/contact/ContactInfoSection";
import { ContactClosingSection } from "@/components/sections/contact/ContactClosingSection";

export const metadata: Metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("contact")} />
      <ContactHeroSection />
      <ContactInfoSection />
      <ContactClosingSection />
    </>
  );
}
