"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { animateFrom, EASE, prefersReducedMotion } from "@/animations/motion";
import { useHeroParallax } from "@/hooks/useHeroParallax";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export interface HeroChoreographyRefs {
  sectionRef: RefObject<HTMLElement | null>;
  mediaParallaxRef: RefObject<HTMLDivElement | null>;
  mediaLayerRef: RefObject<HTMLDivElement | null>;
  staggerItemsRef: RefObject<(HTMLElement | null)[]>;
}

/**
 * Subpage hero entrance, matching the home hero: the image settles from a
 * slight zoom and fade while the copy rises in a stagger. On desktop the media
 * layer then deepens with scroll (see useHeroParallax).
 */
export function useHeroChoreography(): HeroChoreographyRefs {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const staggerItemsRef = useRef<(HTMLElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const animations: Animation[] = [];

    if (mediaLayerRef.current) {
      animations.push(
        animateFrom(
          mediaLayerRef.current,
          { scale: 1.05, opacity: 0.4 },
          { duration: 0.9, ease: EASE.power2Out }
        )
      );
    }

    staggerItemsRef.current
      .filter((item): item is HTMLElement => Boolean(item))
      .forEach((item, index) => {
        animations.push(
          animateFrom(
            item,
            { opacity: 0, y: 14 },
            { duration: 0.65, delay: 0.12 + index * 0.09, ease: EASE.power3Out }
          )
        );
      });

    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  useHeroParallax(sectionRef, mediaParallaxRef);

  return {
    sectionRef,
    mediaParallaxRef,
    mediaLayerRef,
    staggerItemsRef,
  };
}
