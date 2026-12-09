import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SignatureCollectionGrid } from "@/components/sections/home/SignatureCollectionGrid";
import { Button } from "@/components/shared/Button";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function SignatureCollectionSection() {
  const { signatureCollection } = companyData.home;
  const featuredProducts = [...productsData]
    .filter((product) => product.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section className="relative border-t border-line/15 bg-paper py-12 sm:py-16 lg:py-40">
      <Container size="wide">
        <SectionTransition className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <SectionHeading
            eyebrow={signatureCollection.eyebrow}
            heading={signatureCollection.heading}
            description={signatureCollection.description}
            className="max-w-3xl"
          />

          <div className="shrink-0">
            <Button
              href={signatureCollection.cta.href}
              variant="secondary"
              showArrow
            >
              {signatureCollection.cta.label}
            </Button>
          </div>
        </SectionTransition>

        <SignatureCollectionGrid
          products={featuredProducts}
          exploreLabel={signatureCollection.exploreActionLabel}
        />
      </Container>
    </section>
  );
}
