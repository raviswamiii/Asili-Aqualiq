import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function CraftsmanshipStorySection() {
  const { craftsmanshipStory } = companyData.about;
  const stages = craftsmanshipStory.stages;

  return (
    <section
      aria-label={craftsmanshipStory.eyebrow}
      className="relative border-t border-gold/15 bg-ink py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide">
        <SectionHeading
          eyebrow={craftsmanshipStory.eyebrow}
          heading={craftsmanshipStory.heading}
          className="max-w-2xl"
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {stages.map((stage) => (
            <article key={stage.number} className="space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-gold/20 bg-smoke">
                <Image
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-gold/15 pb-3">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs tracking-[0.2em] text-gold">
                    {stage.number}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-bone">
                    {stage.title}
                  </h3>
                </div>
                <p className="text-xs tracking-[0.14em] uppercase text-ash">
                  {stage.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
