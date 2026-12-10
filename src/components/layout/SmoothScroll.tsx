"use client";

import type { RefObject } from "react";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { notifyScroll, setLenis } from "@/lib/scroll";

/** Creates the page's Lenis instance and returns its teardown. */
function startLenis(lenisRef: RefObject<Lenis | null>): () => void {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lenis = new Lenis({
    // Lenis runs its own requestAnimationFrame loop.
    autoRaf: true,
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

  const offScroll = lenis.on("scroll", notifyScroll);

  // Late images and fonts change the page height; re-measure once everything has loaded.
  const remeasure = () => lenis.resize();
  if (document.readyState !== "complete") {
    window.addEventListener("load", remeasure, { once: true });
  }

  return () => {
    window.removeEventListener("load", remeasure);
    offScroll();
    setLenis(null);
    lenisRef.current = null;
    lenis.destroy();
  };
}

/**
 * Smooth scrolling for every device (mouse wheel, trackpad and touch).
 * Scroll-linked effects subscribe through lib/scroll so they move in the same
 * frame as the page. Reduced-motion users get a shorter glide.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => startLenis(lenisRef), []);

  // On every route change: drop any in-flight smooth scroll, adopt the position
  // Next.js set for the new page, and re-measure the new page height.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    const frame = window.requestAnimationFrame(() => lenis.resize());
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
