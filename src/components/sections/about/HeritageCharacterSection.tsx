import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function HeritageCharacterSection() {
  const { heritageCharacter } = companyData.about;

  return (
    <section className="relative border-t border-line/15 bg-panel py-12 sm:py-16 lg:py-36">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16 items-center">
          <SectionTransition className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow={heritageCharacter.eyebrow}
              heading={heritageCharacter.heading}
            />

            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-xl">
              {heritageCharacter.originDescription}
            </p>

            <div className="grid grid-cols-1 gap-5 border-t border-line/20 pt-6 sm:grid-cols-3">
              {heritageCharacter.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-eyebrow text-accent">{metric.label}</p>
                  <p className="mt-1.5 font-editorial text-xl text-ink">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </SectionTransition>

          <div className="lg:col-span-6">
            <ImageReveal
              src={heritageCharacter.image}
              alt={heritageCharacter.imageAlt}
              aspectClass="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
