"use client";

import type Lenis from "lenis";

/**
 * Single owner of page scrolling.
 *
 * Every scroll lock (age gate, mobile menu, product modal) goes through
 * lockScroll() so overlapping locks are reference-counted: the page only
 * unlocks when the last lock is released, and Lenis is paused while locked.
 */

let lenis: Lenis | null = null;
let lockCount = 0;
const scrollListeners = new Set<() => void>();

/**
 * Runs `listener` in the same frame Lenis moves the page (scroll-linked
 * effects stay glued to the scroll). Pair with a window "scroll" listener as a
 * fallback for when Lenis is not running. Returns an unsubscribe function.
 */
export function subscribeScroll(listener: () => void): () => void {
  scrollListeners.add(listener);
  return () => {
    scrollListeners.delete(listener);
  };
}

/** Called by the smooth-scroll provider on every Lenis scroll frame. */
export function notifyScroll(): void {
  scrollListeners.forEach((listener) => listener());
}

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
  if (instance && lockCount > 0) instance.stop();
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function lockScroll(): () => void {
  lockCount += 1;
  if (lockCount === 1) {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenis?.stop();
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
    }
  };
}

export function scrollToElement(target: Element | null | undefined): void {
  if (!(target instanceof HTMLElement)) return;
  if (lenis) {
    lenis.scrollTo(target);
    return;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}
