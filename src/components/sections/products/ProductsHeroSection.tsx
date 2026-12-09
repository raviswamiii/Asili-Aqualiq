"use client";

import Image from "next/image";
import { scrollToElement } from "@/lib/scroll";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import { useHeroChoreography } from "@/hooks/useHeroChoreography";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import {
  HeroAmbientChrome,
  HeroSpecStrip,
} from "@/components/shared/HeroAmbientChrome";

export function ProductsHeroSection() {
  const { hero, collection, signatureShowcase } = companyData.productsPage;
  const { brand } = companyData;
  const { sectionRef, mediaParallaxRef, mediaLayerRef, staggerItemsRef } =
    useHeroChoreography();

  const originName = brand.originLabel.split("·")[0]?.trim() || brand.name;
  const specs = [
    { label: "Archive Volume", value: `${productsData.length} Bottlings` },
    { label: "Estate Origin", value: originName },
    { label: "Featured", value: signatureShowcase.eyebrow },
  ];

  const scrollToCollection = () => {
    scrollToElement(sectionRef.current?.nextElementSibling);
  };

  return (
    <section
      ref={sectionRef}
      aria-label={hero.eyebrow}
      className="relative mt-14 sm:mt-16 md:mt-[72px] lg:mt-0 min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-72px)] lg:min-h-[100svh] flex items-end md:items-center overflow-hidden bg-paper pt-24 pb-10 sm:pt-28 sm:pb-14 md:py-20 lg:py-28"
    >
      {/* Full-Viewport Bottle Stage with Home-Matched Reveal & Parallax */}
      <div
        ref={mediaParallaxRef}
        className="absolute inset-0 will-change-transform bg-paper"
      >
        <div
          ref={mediaLayerRef}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[84%_center] sm:object-[78%_center] md:object-[72%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-paper/85 via-paper/25 md:from-paper md:via-paper/45 md:via-[34%] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-paper via-paper/75 via-[42%] to-transparent md:from-paper/70 md:via-transparent md:via-[24%] md:to-transparent"
          />
        </div>
      </div>

      <HeroAmbientChrome />

      <Container size="wide" className="relative z-10">
        <div className="max-w-lg md:max-w-md lg:max-w-2xl">
          <p
            ref={(el) => {
              staggerItemsRef.current[0] = el;
            }}
            className="text-[11px] sm:text-xs lg:text-eyebrow tracking-[0.22em] sm:tracking-[0.24em] uppercase font-medium text-accent mb-2.5 sm:mb-3.5 lg:mb-5 inline-flex items-center gap-2.5 sm:gap-3"
          >
            <span className="h-px w-5 sm:w-8 bg-accent/75" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1
            ref={(el) => {
              staggerItemsRef.current[1] = el;
            }}
            className="font-editorial font-normal uppercase tracking-[-0.015em] leading-[0.96] text-[clamp(2.25rem,9.5vw,3.5rem)] sm:text-[clamp(2.75rem,6.2vw,4rem)] lg:text-[clamp(3.25rem,5.6vw,5.5rem)] text-ink text-foil"
          >
            {hero.heading}
          </h1>

          <p
            ref={(el) => {
              staggerItemsRef.current[2] = el;
            }}
            className="mt-3 sm:mt-4 lg:mt-6 font-editorial italic text-[1.15rem] sm:text-2xl md:text-[1.65rem] lg:text-3xl text-gold leading-snug"
          >
            {companyData.home.signatureCollection.heading}
          </p>

          <p
            ref={(el) => {
              staggerItemsRef.current[3] = el;
            }}
            className="mt-3 sm:mt-3.5 lg:mt-4 max-w-md text-[13.5px] sm:text-[15px] lg:text-base leading-relaxed text-soft/85 lg:text-muted"
          >
            {hero.description}
          </p>

          <div
            ref={(el) => {
              staggerItemsRef.current[4] = el;
            }}
            className="mt-6 sm:mt-7 lg:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button
              onClick={scrollToCollection}
              variant="primary"
              showArrow
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {collection.eyebrow}
            </Button>
            <Button
              href={collection.modalLabels.inquireHref}
              variant="secondary"
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {collection.modalLabels.inquireCta}
            </Button>
          </div>

          
        </div>
      </Container>
    </section>
  );
}
