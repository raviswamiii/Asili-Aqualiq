import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function TastingExperienceSection() {
  const { tastingExperience } = companyData.home;

  return (
    <section className="relative border-t border-line/15 bg-paper py-12 sm:py-16 lg:py-40">
      <Container size="wide">
        {/* Small screens: heading, image, pillars. lg: image left across both rows, heading and pillars right. */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-10">
          <SectionTransition className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">
            <SectionHeading
              heading={tastingExperience.heading}
              description={tastingExperience.description}
            />
          </SectionTransition>

          {/* Macro Crystal Glass Study */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
            <ImageReveal
              src={tastingExperience.image}
              alt={tastingExperience.imageAlt}
              aspectClass="aspect-[3/4]"
              className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
              objectPosition="object-center"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          {/* Sensory Editorial Breakdown */}
          <SectionTransition delay={0.08} className="lg:col-span-7 lg:col-start-6 lg:self-start">
            <div className="divide-y divide-line/20 border-y border-line/20">
              {tastingExperience.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-4">
                    <h3 className="font-editorial text-2xl sm:text-3xl text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-label text-accent">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <p className="sm:col-span-8 text-sm sm:text-base leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-muted/80">
              {tastingExperience.disclaimer}
            </p>
          </SectionTransition>
        </div>
      </Container>
    </section>
  );
}
