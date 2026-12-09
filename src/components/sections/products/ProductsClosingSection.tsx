import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ProductsClosingSection() {
  const { closing } = companyData.productsPage;

  return (
    <section className="relative overflow-hidden border-t border-line/15 bg-paper py-14 sm:py-20 lg:py-44">
      <div className="absolute inset-0">
        <Image
          src={closing.image}
          alt={closing.imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-paper via-paper/65 to-panel"
        />
      </div>

      <Container size="wide" className="relative z-10 text-center">
        <SectionTransition>
          <p className="text-eyebrow text-accent mb-5">{closing.eyebrow}</p>

          <h2 className="text-section text-ink lg:whitespace-nowrap">
            {closing.heading}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-muted">
            {closing.description}
          </p>
        </SectionTransition>
      </Container>
    </section>
  );
}
