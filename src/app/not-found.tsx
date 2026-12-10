import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { buttonClassName } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "Page not found",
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
          404
        </p>

        <h1 className="mt-6 sm:mt-8 font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.12em] text-ink">
          <span className="sr-only">Error 404: </span>
          Page not found
        </h1>

        <p className="mt-3 font-accent italic text-lg sm:text-xl text-gold">
          This bottle isn&rsquo;t on the shelf.
        </p>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
          The link may be broken, or the page has moved.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className={buttonClassName("primary")}>
            Go to home page
          </Link>
          <Link href="/collection" className={buttonClassName("secondary")}>
            Browse the collection
          </Link>
        </div>
      </Container>
    </section>
  );
}
