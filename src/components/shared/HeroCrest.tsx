import Image from "next/image";
import Link from "next/link";
import type { Ref } from "react";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";

/** The navbar hides its small logo while this crest is on screen. */
export const HERO_CREST_ID = "hero-crest";

/** Intrinsic size = largest rendered height (xl:h-24 = 96px), so the optimizer serves a small file. */
const CREST_HEIGHT = 96;
const CREST_WIDTH = Math.round(
  (companyData.brand.logo.width * CREST_HEIGHT) / companyData.brand.logo.height
);

interface HeroCrestProps {
  ref?: Ref<HTMLDivElement>;
}

/** Brand crest between two gold rules, top-left of every page hero (tablet and up). */
export function HeroCrest({ ref }: HeroCrestProps) {
  return (
    <div className="hero-crest hidden md:block pointer-events-none absolute inset-x-0 top-5 z-20">
      <Container size="wide">
        <div
          id={HERO_CREST_ID}
          ref={ref}
          className="inline-flex items-center justify-center gap-3 sm:gap-3.5"
        >
          <span
            aria-hidden="true"
            className="h-px w-7 sm:w-10 lg:w-12 bg-gradient-to-r from-gold/40 to-gold"
          />
          {/* The overlay ignores clicks so the hero stays usable; only the crest itself is a link */}
          <Link
            href={companyData.routes.home}
            aria-label={`${companyData.brand.name} home`}
            className="pointer-events-auto shrink-0 transition-opacity duration-300 hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <Image
              src={companyData.brand.logo.src}
              alt={companyData.brand.logo.alt}
              width={CREST_WIDTH}
              height={CREST_HEIGHT}
              // Hidden below md: lazy means phones never download it; md+ renders 57px wide, xl+ 69px.
              sizes={`(min-width: 1280px) ${CREST_WIDTH}px, ${Math.round((CREST_WIDTH * 80) / CREST_HEIGHT)}px`}
              loading="lazy"
              className="h-14 sm:h-16 md:h-20 xl:h-24 w-auto object-contain"
            />
          </Link>
          <span
            aria-hidden="true"
            className="h-px w-7 sm:w-10 lg:w-12 bg-gradient-to-l from-gold/40 to-gold"
          />
        </div>
      </Container>
    </div>
  );
}
