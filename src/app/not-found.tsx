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
    <section className="flex min-h-[80svh] items-center pt-28 pb-20">
      <Container size="narrow">
        <p className="text-label text-gold">Error 404</p>
        <h1 className="mt-4 font-editorial text-4xl sm:text-6xl text-ink">
          This page isn&rsquo;t on the shelf
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          The address may be mistyped, or the page has moved. Start from the
          home page or browse the collection.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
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
