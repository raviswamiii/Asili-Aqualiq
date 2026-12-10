"use client";

import type { RefObject } from "react";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/animations/motion";
import { subscribeScroll } from "@/lib/scroll";

/** Desktop only, like the original effect. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * Scroll-linked hero depth on desktop: while the hero scrolls from the top of
 * the viewport until it has fully left, the media layer zooms to 1.07, drifts
 * down 4% of its height and dims to 45%. Transform/opacity only.
 */
export function useHeroParallax(
  sectionRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>
): void {
  useEffect(() => {
    const section = sectionRef.current;
    const target = targetRef.current;
    if (!section || !target || prefersReducedMotion()) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    let sectionTop = 0;
    let sectionHeight = 1;
    let lastProgress = -1;
    let unsubscribe: (() => void) | null = null;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      sectionHeight = rect.height || 1;
    };

    const apply = () => {
      const progress = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / sectionHeight));
      if (progress === lastProgress) return;
      lastProgress = progress;
      if (progress === 0) {
        target.style.transform = "";
        target.style.opacity = "";
        return;
      }
      target.style.transform = `translate3d(0, ${4 * progress}%, 0) scale(${1 + 0.07 * progress})`;
      target.style.opacity = String(1 - 0.55 * progress);
    };

    const remeasure = () => {
      measure();
      lastProgress = -1;
      apply();
    };

    const enable = () => {
      if (unsubscribe) return;
      remeasure();
      const offLenis = subscribeScroll(apply);
      window.addEventListener("scroll", apply, { passive: true });
      window.addEventListener("resize", remeasure);
      unsubscribe = () => {
        offLenis();
        window.removeEventListener("scroll", apply);
        window.removeEventListener("resize", remeasure);
      };
    };

    const disable = () => {
      unsubscribe?.();
      unsubscribe = null;
      lastProgress = -1;
      target.style.transform = "";
      target.style.opacity = "";
    };

    const sync = () => (desktop.matches ? enable() : disable());
    sync();
    desktop.addEventListener("change", sync);

    return () => {
      desktop.removeEventListener("change", sync);
      disable();
    };
  }, [sectionRef, targetRef]);
}
