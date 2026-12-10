"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { registerGsap, ScrollTrigger } from "@/animations/gsapConfig";
import { setLenis } from "@/lib/scroll";

/**
 * Smooth scrolling for every device (mouse wheel, trackpad and touch),
 * synced with GSAP ScrollTrigger. Reduced-motion users get a shorter glide.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gsap = registerGsap();
    const lenis = new Lenis({
      // Lerp glides continuously toward the target, so rapid wheel/trackpad
      // events blend into one motion instead of restarting an easing curve.
      lerp: prefersReduced ? 0.2 : 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      // Touch screens get the same smoothing, with natural momentum on release.
      syncTouch: true,
      syncTouchLerp: prefersReduced ? 0.15 : 0.075,
      touchMultiplier: 1,
      // Lenis would otherwise drop all smoothing (lerp 1) when the OS asks for
      // reduced motion, e.g. Windows with animation effects off; the shorter lerp above covers that case.
      respectReducedMotion: false,
      // Overlays (age gate, mobile menu, product modal) scroll natively even while the page is locked.
      allowNestedScroll: true,
      // Clicking a link mid-glide stops the glide instead of carrying it onto the next page.
      stopInertiaOnNavigate: true,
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
