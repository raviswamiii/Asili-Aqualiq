import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, productListJsonLd } from "@/lib/structuredData";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductsHeroSection } from "@/components/sections/products/ProductsHeroSection";
import { ProductsCatalogSections } from "@/components/sections/products/ProductsCatalogSections";
import { SignatureShowcaseSection } from "@/components/sections/products/SignatureShowcaseSection";
import { ProductsClosingSection } from "@/components/sections/products/ProductsClosingSection";

export const metadata: Metadata = buildPageMetadata("collection");

export default function CollectionPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd("collection"), productListJsonLd()]} />
      <ProductsHeroSection />
      <ProductsCatalogSections />
      <SignatureShowcaseSection />
      <ProductsClosingSection />
    </>
  );
}
