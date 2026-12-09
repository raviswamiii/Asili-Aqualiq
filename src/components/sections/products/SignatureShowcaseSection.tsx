import Image from "next/image";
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
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left: Full Uncropped Flagship Bottle & Studio Detail */}
          <SectionTransition className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-line/25 bg-paper">
              <Image
                src={signatureShowcase.macroImage}
                alt={signatureShowcase.macroImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="relative aspect-[3/4] overflow-hidden border border-line/20 bg-paper">
                <Image
                  src={featured.bottleImage}
                  alt={featured.primaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 24vw"
                  className="object-contain object-center"
                />
              </div>
              <div className="space-y-3">
                <p className="text-eyebrow text-accent">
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
            </div>
          </SectionTransition>

          {/* Right: Editorial Character & Tasting Notes */}
          <SectionTransition delay={0.08} className="lg:col-span-6 space-y-8">
            <SectionHeading
              eyebrow={signatureShowcase.eyebrow}
              heading={signatureShowcase.heading}
              description={signatureShowcase.description}
            />

            <p className="text-sm sm:text-base leading-relaxed text-gold">
              {featured.fullDescription}
            </p>

            <div className="divide-y divide-line/20 border-y border-line/20">
              <div className="py-4">
                <p className="text-eyebrow text-accent">
                  {collection.modalLabels.aroma}
                </p>
                <p className="mt-1.5 text-sm text-ink/90">
                  {featured.aroma}
                </p>
              </div>
              <div className="py-4">
                <p className="text-eyebrow text-accent">
                  {collection.modalLabels.flavour}
                </p>
                <p className="mt-1.5 text-sm text-ink/90">
                  {featured.flavour}
                </p>
              </div>
              <div className="py-4">
                <p className="text-eyebrow text-accent">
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
                showArrow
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
