import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function HeritageOriginSection() {
  const { heritageOrigin } = companyData.home;

  return (
    <section className="relative border-t border-gold/15 bg-smoke py-24 sm:py-32 lg:py-40 overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <SectionTransition className="lg:col-span-7">
            <SectionHeading
              eyebrow={heritageOrigin.eyebrow}
              heading={heritageOrigin.heading}
            />
          </SectionTransition>

          <SectionTransition delay={0.1} className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-gilt">
              {heritageOrigin.subheading}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ash">
              {heritageOrigin.story}
            </p>
          </SectionTransition>
        </div>

        {/* Wide Cinematic Atmospheric Landscape */}
        <SectionTransition className="mt-12 sm:mt-16">
          <div className="relative aspect-[16/9] max-h-[78vh] w-full overflow-hidden border border-gold/25 bg-ink">
            <Image
              src={heritageOrigin.image}
              alt={heritageOrigin.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20"
            />
          </div>
        </SectionTransition>

        <p className="mt-8 text-xs text-ash/75">
          {heritageOrigin.originNote}
        </p>
      </Container>
    </section>
  );
}
