"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { companyData } from "@/data/companyData";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function CraftsmanshipJourneySection() {
  const { craftsmanshipJourney } = companyData.home;
  const stages = craftsmanshipJourney.stages;

  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const wrapper = pinWrapperRef.current;
    if (!wrapper) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gsap = registerGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const stageCount = stages.length;

      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: `+=${stageCount * 75}%`,
            pin: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                stageCount - 1,
                Math.floor(self.progress * stageCount)
              );
              setActiveStage(index);
            },
          },
        }
      );
    });

    return () => mm.revert();
  }, [stages.length]);

  const currentStage = stages[activeStage] ?? stages[0];

  return (
    <section
      aria-label={craftsmanshipJourney.eyebrow}
      className="relative border-t border-line/15 bg-paper"
    >
      {/* Desktop Pinned Documentary Experience */}
      <div
        ref={pinWrapperRef}
        className="hidden lg:flex relative h-screen min-h-[680px] w-full items-center overflow-hidden bg-paper"
      >
        {/* Crossfading full-bleed background photography */}
        <div className="absolute inset-0">
          {stages.map((stage, idx) => (
            <div
              key={stage.number}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                idx === activeStage
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-[1.04]"
              }`}
            >
              <Image
                src={stage.image}
                alt={stage.imageAlt}
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-paper/92 via-paper/20 to-paper/82"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-paper/85 via-transparent to-paper/55"
          />
        </div>

        <Container size="wide" className="relative z-10">
          <div className="grid grid-cols-12 items-center gap-12">
            {/* Left Progress & Stage Navigator */}
            <div className="col-span-5 space-y-8">
              <div>
                <p className="text-eyebrow text-accent mb-3 inline-flex items-center gap-3">
                  <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
                  <span>{craftsmanshipJourney.eyebrow}</span>
                </p>
                <h2 className="font-editorial text-4xl xl:text-5xl text-ink leading-tight">
                  {craftsmanshipJourney.heading}
                </h2>
              </div>

              <div className="space-y-3 border-l border-line/25 pl-6">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={stage.number}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`group flex w-full items-baseline py-2 text-left transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "text-ink"
                          : "text-muted/65 hover:text-gold"
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`text-xs tracking-[0.2em] ${
                            isActive ? "text-accent" : "text-muted/60"
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span className="font-editorial text-2xl xl:text-3xl">
                          {stage.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Stage Editorial Narrative (Unboxed Typography) */}
            <div className="col-span-5 col-start-8 [text-shadow:0_2px_18px_rgba(9,9,11,0.9)]">
              <div className="flex items-center justify-between border-b border-line/30 pb-3">
                <span className="text-eyebrow text-accent">
                  Stage {currentStage.number} / 0{stages.length}
                </span>
                <span className="text-[11px] tracking-[0.18em] uppercase text-gold">
                  {currentStage.subtitle}
                </span>
              </div>

              <h3 className="mt-5 font-editorial text-4xl xl:text-5xl text-ink">
                {currentStage.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-ink/90">
                {currentStage.description}
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-gold/85">
                {currentStage.detail}
              </p>

              {/* Progress Bar */}
              <div className="mt-6 grid grid-cols-4 gap-2">
                {stages.map((stage, idx) => (
                  <div
                    key={stage.number}
                    className={`h-[2px] transition-colors duration-500 ${
                      idx <= activeStage ? "bg-accent" : "bg-accent/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile & Tablet Stacked Documentary View */}
      <div className="lg:hidden py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={craftsmanshipJourney.eyebrow}
            heading={craftsmanshipJourney.heading}
            description={craftsmanshipJourney.description}
          />

          <div className="mt-12 space-y-12">
            {stages.map((stage) => (
              <article
                key={stage.number}
                className="border border-line/20 bg-panel/75 overflow-hidden"
              >
                <div className="relative aspect-[16/9] w-full bg-paper">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-paper/85 border border-line/30 px-3 py-1 text-[11px] tracking-[0.2em] uppercase text-gold">
                    Stage {stage.number}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-eyebrow text-accent">{stage.subtitle}</p>
                  <h3 className="mt-2 font-editorial text-3xl text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-gold leading-relaxed">
                    {stage.description}
                  </p>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
