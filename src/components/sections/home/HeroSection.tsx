"use client";

import type { CSSProperties } from "react";
import { HeroImage } from "@/components/shared/HeroImage";
import { useRef } from "react";
import { companyData } from "@/data/companyData";
import { animateFrom, EASE, prefersReducedMotion } from "@/animations/motion";
import type { FromState } from "@/animations/motion";
import { useHeroParallax } from "@/hooks/useHeroParallax";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { HeroCrest } from "@/components/shared/HeroCrest";

export function HeroSection() {
  const { hero } = companyData.home;
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement | null>(null);
  const bodyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  // Entrance: the bottles settle from a slight zoom while crest, headline lines and copy rise in turn.
  useIsomorphicLayoutEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const animations: Animation[] = [];
    const play = (
      element: Element | null,
      from: FromState,
      duration: number,
      delay: number,
      ease: string = EASE.power3Out
    ) => {
      if (element) animations.push(animateFrom(element, from, { duration, delay, ease }));
    };

    play(mediaLayerRef.current, { scale: 1.05, opacity: 0.4 }, 0.9, 0, EASE.power2Out);
    play(crestRef.current, { opacity: 0, y: 12 }, 0.55, 0.06);
    lineRefs.current.forEach((line, index) =>
      play(line, { yPercent: 100, opacity: 0 }, 0.7, 0.18 + index * 0.1)
    );
    play(supportingRef.current, { opacity: 0, y: 14 }, 0.6, 0.32);
    play(bodyRef.current, { opacity: 0, y: 12 }, 0.6, 0.4);
    play(ctaRef.current, { opacity: 0, y: 12 }, 0.55, 0.48);

    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  // Desktop: the bottles deepen and dim as the hero scrolls away.
  useHeroParallax(sectionRef, mediaParallaxRef);

  return (
    <section
      ref={sectionRef}
      aria-label={hero.headlineLines.join(" ")}
      className="hero-shell hero-shell--crest relative flex overflow-hidden bg-paper"
      style={{ "--stage-aspect": hero.mobileImageAspect } as CSSProperties}
    >
      {/* Full-Screen Right-Aligned Bottle Campaign Layer */}
      <div
        ref={mediaParallaxRef}
        className="hero-media absolute inset-0 will-change-transform"
      >
        <div
          ref={mediaLayerRef}
          className="relative h-full w-full will-change-transform"
        >
          <HeroImage
            src={hero.image}
            mobileSrc={hero.mobileImage}
            alt={hero.imageAlt}
            className="object-contain object-center landscape:object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden landscape:block bg-gradient-to-r from-paper via-paper/45 via-[34%] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden landscape:block bg-gradient-to-t from-paper via-paper/70 via-[28%] to-transparent to-[52%] landscape:from-paper/70 landscape:via-transparent landscape:via-[24%] landscape:to-transparent"
          />
        </div>
      </div>

      <HeroCrest ref={crestRef} />

      {/* Left-Aligned Editorial Copy */}
      <Container size="wide" className="relative z-10">
        <div className="hero-copy max-w-lg md:max-w-md lg:max-w-2xl text-left">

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
                  {/* Keeps a word break between lines in the heading text ("THE ART OF TIME") without changing the layout */}
                  {index < hero.headlineLines.length - 1 ? " " : null}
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
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

     
    </section>
  );
}
