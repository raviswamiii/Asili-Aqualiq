import type { Metadata } from "next";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { buttonClassName } from "@/components/shared/Button";

const { notFound } = companyData;

export const metadata: Metadata = {
  title: notFound.metaTitle,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center pt-28 pb-20">
      <Container size="narrow" className="flex flex-col items-center text-center">
        {/* Signature gold-foil numerals, the page's one big moment */}
        <p
          aria-hidden="true"
          className="text-foil font-display font-extrabold leading-[0.8] tracking-[-0.01em] text-[clamp(8rem,40vw,19rem)] select-none"
        >
          {notFound.code}
        </p>

        <h1 className="mt-6 sm:mt-8 font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.12em] text-ink">
          <span className="sr-only">{notFound.code}: </span>
          {notFound.heading}
        </h1>

        <p className="mt-3 font-accent italic text-lg sm:text-xl text-gold">
          {notFound.tagline}
        </p>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
          {notFound.description}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href={notFound.primaryCta.href} className={buttonClassName("primary")}>
            {notFound.primaryCta.label}
          </Link>
          <Link href={notFound.secondaryCta.href} className={buttonClassName("secondary")}>
            {notFound.secondaryCta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
