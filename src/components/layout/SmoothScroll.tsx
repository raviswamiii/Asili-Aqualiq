"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { registerGsap, ScrollTrigger } from "@/animations/gsapConfig";
import { setLenis } from "@/lib/scroll";

/**
 * Smooth scrolling provider synced cleanly with GSAP ScrollTrigger.
 * Automatically bypassed when reduced motion is enabled or on coarse pointers.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarsePointer) return;

    const gsap = registerGsap();
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenisRef.current = lenis;
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Late images and fonts change the page height; re-measure once everything has loaded.
    const remeasure = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    if (document.readyState !== "complete") {
      window.addEventListener("load", remeasure, { once: true });
    }

    return () => {
      window.removeEventListener("load", remeasure);
      gsap.ticker.remove(update);
      setLenis(null);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  // On every route change: drop any in-flight smooth scroll, adopt the position
  // Next.js set for the new page, and re-measure the new page height.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    const frame = window.requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
