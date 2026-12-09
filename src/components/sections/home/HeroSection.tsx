"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { companyData } from "@/data/companyData";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";

export function HeroSection() {
  const { hero } = companyData.home;
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement | null>(null);
  const bodyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gsap = registerGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (mediaLayerRef.current) {
        tl.fromTo(
          mediaLayerRef.current,
          { scale: 1.05, opacity: 0.4 },
          { scale: 1, opacity: 1, duration: 0.9, ease: "power2.out" }
        );
      }

      if (crestRef.current) {
        tl.fromTo(
          crestRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          0.06
        );
      }

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          0.14
        );
      }

      const validLines = lineRefs.current.filter(Boolean);
      if (validLines.length > 0) {
        tl.fromTo(
          validLines,
          { yPercent: 100, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.18
        );
      }

      if (supportingRef.current) {
        tl.fromTo(
          supportingRef.current,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0.32
        );
      }

      if (bodyRef.current) {
        tl.fromTo(
          bodyRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0.4
        );
      }

      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          0.48
        );
      }

      if (scrollHintRef.current) {
        tl.fromTo(
          scrollHintRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.5 },
          0.65
        );
      }

      // Desktop scroll-linked subtle hero bottle scale/dimming on separate wrapper
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!mediaParallaxRef.current) return;
        gsap.to(mediaParallaxRef.current, {
          scale: 1.07,
          yPercent: 4,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={hero.eyebrow}
      className="relative mt-14 sm:mt-16 md:mt-[72px] lg:mt-0 min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-72px)] lg:min-h-[100svh] flex items-end md:items-center overflow-hidden bg-paper pt-24 pb-10 sm:pt-28 sm:pb-14 md:py-20 lg:pt-40 lg:pb-12 xl:pt-44 xl:pb-16"
    >
      {/* Full-Screen Right-Aligned Bottle Campaign Layer */}
      <div
        ref={mediaParallaxRef}
        className="absolute inset-0 will-change-transform"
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
            className="object-cover object-[76%_center] sm:object-[74%_center] md:object-[70%_center] lg:object-center"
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

      {/* Top-Left Hero Brand Crest (Desktop) */}
      <div className="hidden lg:block pointer-events-none absolute inset-x-0 top-5 z-20">
        <Container size="wide">
          <div
            id="home-hero-crest"
            ref={crestRef}
            className="inline-flex items-center justify-center gap-3 sm:gap-3.5"
          >
            <span
              aria-hidden="true"
              className="h-px w-7 sm:w-10 lg:w-12 bg-gradient-to-r from-transparent via-accent/65 to-gold/90"
            />
            <Image
              src="/images/brand-logo.png"
              alt={companyData.brand.logo.alt}
              width={357}
              height={499}
              priority
              className="h-14 sm:h-16 md:h-20 xl:h-24 w-auto shrink-0 object-contain"
            />
            <span
              aria-hidden="true"
              className="h-px w-7 sm:w-10 lg:w-12 bg-gradient-to-l from-transparent via-accent/65 to-gold/90"
            />
          </div>
        </Container>
      </div>

      {/* Left-Aligned Editorial Copy */}
      <Container size="wide" className="relative z-10">
        <div className="max-w-lg md:max-w-md lg:max-w-2xl text-left">
          <p
            ref={eyebrowRef}
            className="text-[11px] sm:text-xs lg:text-eyebrow tracking-[0.22em] sm:tracking-[0.24em] uppercase font-medium text-accent mb-2.5 sm:mb-3.5 lg:mb-5 inline-flex items-center gap-2.5 sm:gap-3"
          >
            <span className="h-px w-5 sm:w-8 bg-accent/75" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="font-editorial font-normal uppercase tracking-[-0.015em] leading-[0.96] text-[clamp(2.25rem,9.5vw,3.5rem)] sm:text-[clamp(2.75rem,6.2vw,4rem)] lg:text-[clamp(3.25rem,5.6vw,5.5rem)] text-ink">
            {hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-0.5 sm:pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[index] = el;
                  }}
                  className="block will-change-transform text-foil"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={supportingRef}
            className="mt-2.5 sm:mt-3.5 lg:mt-5 font-editorial italic text-[1.15rem] sm:text-2xl md:text-[1.65rem] lg:text-3xl text-gold leading-snug"
          >
            {hero.supportingHeadline}
          </p>

          <p
            ref={bodyRef}
            className="mt-2.5 sm:mt-3 lg:mt-3.5 max-w-md text-[13.5px] sm:text-[15px] lg:text-base leading-relaxed text-soft/85 lg:text-muted"
          >
            {hero.description}
          </p>

          <div
            ref={ctaRef}
            className="mt-5 sm:mt-6 lg:mt-8 flex flex-wrap items-center justify-start gap-3 sm:gap-4"
          >
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              showArrow
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

     
    </section>
  );
}
