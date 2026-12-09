import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function OurPhilosophySection() {
  const { philosophy } = companyData.about;

  return (
    <section className="relative border-t border-line/15 bg-panel py-12 sm:py-16 lg:py-40">
      <Container size="wide">
        <SectionTransition className="max-w-5xl">
          <SectionHeading
            eyebrow={philosophy.eyebrow}
            heading={philosophy.heading}
          />

          <blockquote className="mt-6 sm:mt-8 lg:mt-10 border-l border-accent pl-5 sm:pl-8 lg:pl-10 font-editorial italic text-xl sm:text-3xl lg:text-4xl leading-snug text-gold">
            {philosophy.quote}
          </blockquote>
        </SectionTransition>

        <div className="mt-8 sm:mt-10 lg:mt-16 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16 items-start lg:items-center">
          <div className="lg:col-span-5">
            <ImageReveal
              src={philosophy.image}
              alt={philosophy.imageAlt}
              aspectClass="aspect-[3/4]"
              className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
              objectPosition="object-center"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <SectionTransition className="lg:col-span-7 space-y-7 sm:space-y-8 lg:space-y-10">
            <div className="space-y-5 text-sm sm:text-base leading-relaxed text-muted">
              {philosophy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="divide-y divide-line/20 border-y border-line/20">
              {philosophy.principles.map((item, idx) => (
                <div key={item.title} className="py-6 grid grid-cols-1 gap-2 sm:grid-cols-12">
                  <span className="sm:col-span-2 text-xs tracking-[0.22em] uppercase text-accent">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-editorial text-2xl text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SectionTransition>
        </div>
      </Container>
    </section>
  );
}
