import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function BrandIntroSection() {
  const { brandIntroduction } = companyData.home;

  return (
    <section className="relative border-t border-line/15 bg-panel py-12 sm:py-16 lg:py-40">
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Asymmetric Typography */}
          <SectionTransition className="lg:col-span-6 lg:pr-8">
            <SectionHeading
              eyebrow={brandIntroduction.eyebrow}
              heading={brandIntroduction.heading}
              size="section"
            />

            <p className="mt-5 sm:mt-6 lg:mt-8 font-editorial text-2xl sm:text-3xl leading-snug text-gold">
              {brandIntroduction.statement}
            </p>

            <p className="mt-4 sm:mt-5 lg:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-muted">
              {brandIntroduction.body}
            </p>

            <div className="mt-6 sm:mt-8 lg:mt-10">
              <Button href={brandIntroduction.cta.href} variant="ghost" showArrow>
                {brandIntroduction.cta.label}
              </Button>
            </div>
          </SectionTransition>

          {/* Right Editorial Still Life */}
          <div className="lg:col-span-5 lg:col-start-8">
            <ImageReveal
              src={brandIntroduction.image}
              alt={brandIntroduction.imageAlt}
              aspectClass="aspect-[3/4]"
              className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
              objectPosition="object-center"
              sizes="(max-width: 1024px) 100vw, 42vw"
              caption={brandIntroduction.caption}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
