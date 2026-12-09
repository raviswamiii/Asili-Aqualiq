import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ContactIntroSection() {
  const { introduction } = companyData.contactPage;

  return (
    <section className="border-t border-line/15 bg-panel py-16 sm:py-24">
      <Container size="wide">
        <SectionTransition className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={introduction.eyebrow}
              heading={introduction.heading}
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              {introduction.description}
            </p>
            <p className="border-l border-line/40 pl-4 text-xs leading-relaxed text-gold/85">
              {introduction.note}
            </p>
          </div>
        </SectionTransition>
      </Container>
    </section>
  );
}
