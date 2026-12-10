import Image from "next/image";
import { LazyMount } from "@/components/shared/LazyMount";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function SignatureShowcaseSection() {
  const { signatureShowcase, collection } = companyData.productsPage;
  const featured =
    productsData.find((p) => p.slug === signatureShowcase.featuredProductSlug) ??
    productsData[0];

  if (!featured) return null;

  return (
    <section className="relative border-t border-line/15 bg-panel py-12 sm:py-16 lg:py-40 overflow-hidden">
      <Container size="wide">
        {/* Small screens: heading, images, notes. lg: images left across both rows, heading and notes right. */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-8">
          <SectionTransition className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-end">
            <SectionHeading
              heading={signatureShowcase.heading}
              description={signatureShowcase.description}
            />
          </SectionTransition>

          {/* Full Uncropped Flagship Bottle & Studio Detail */}
          {/*
            Phones: macro, name, bottle stacked.
            sm–lg: name on top, then bottle card and macro side by side at the card's height (no full-width band).
            lg: macro full width on top, bottle card and name below.
          */}
          <SectionTransition className="lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center grid grid-cols-1 gap-6 sm:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-line/25 bg-paper sm:col-start-2 sm:row-start-2 sm:aspect-auto lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:aspect-[16/9]">
              <LazyMount>
                <Image
                  src={signatureShowcase.macroImage}
                  alt={signatureShowcase.macroImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 48vw"
                  className="object-cover object-center"
                />
              </LazyMount>
            </div>

            <div className="space-y-3 sm:col-span-2 sm:row-start-1 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:self-center">
              <p className="text-label text-accent">
                {featured.category}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-ink">
                {featured.name}
              </h3>
              {featured.caskType ? (
                <p className="text-xs leading-relaxed text-muted">
                  {featured.caskType}
                </p>
              ) : null}
            </div>

            <div className="relative aspect-[3/4] w-full min-[480px]:max-w-xs overflow-hidden border border-line/20 bg-paper sm:col-start-1 sm:row-start-2 sm:max-w-none">
              <LazyMount>
                <Image
                  src={featured.bottleImage}
                  alt={featured.primaryImageAlt}
                  fill
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 240px, 24vw"
                  className="object-contain object-center"
                />
              </LazyMount>
            </div>
          </SectionTransition>

          {/* Editorial Character & Tasting Notes */}
          <SectionTransition delay={0.08} className="lg:col-span-6 lg:col-start-7 lg:self-start space-y-8">
            <p className="text-sm sm:text-base leading-relaxed text-gold">
              {featured.fullDescription}
            </p>

            <div className="divide-y divide-line/20 border-y border-line/20">
              <div className="py-4">
                <p className="text-label text-accent">
                  {collection.modalLabels.aroma}
                </p>
                <p className="mt-1.5 text-sm text-ink/90">
                  {featured.aroma}
                </p>
              </div>
              <div className="py-4">
                <p className="text-label text-accent">
                  {collection.modalLabels.flavour}
                </p>
                <p className="mt-1.5 text-sm text-ink/90">
                  {featured.flavour}
                </p>
              </div>
              <div className="py-4">
                <p className="text-label text-accent">
                  {collection.modalLabels.finish}
                </p>
                <p className="mt-1.5 text-sm text-ink/90">
                  {featured.finish}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                href={collection.modalLabels.inquireHref}
                variant="primary"
              >
                {collection.modalLabels.inquireCta}
              </Button>
            </div>
          </SectionTransition>
        </div>
      </Container>
    </section>
  );
}
