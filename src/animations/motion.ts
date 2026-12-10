"use client";

/**
 * Dependency-free motion helpers built on the Web Animations API and
 * IntersectionObserver. Every animation is transform/opacity only, so it runs
 * on the compositor and never blocks scrolling.
 */

/** Cubic-bezier equivalents of the easing curves the site uses. */
export const EASE = {
  /** Gentle deceleration (quad out). */
  power2Out: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  /** Stronger deceleration (cubic out). */
  power3Out: "cubic-bezier(0.215, 0.61, 0.355, 1)",
} as const;

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Start state of an entrance; the end state is always the element's resting style. */
export interface FromState {
  opacity?: number;
  /** px */
  x?: number;
  /** px */
  y?: number;
  /** % of the element's own height */
  yPercent?: number;
  scale?: number;
}

export interface TweenOptions {
  /** seconds */
  duration: number;
  /** seconds */
  delay?: number;
  ease?: string;
}

function toTransform({ x = 0, y = 0, yPercent = 0, scale = 1 }: FromState): string {
  const parts: string[] = [];
  if (x || y) parts.push(`translate3d(${x}px, ${y}px, 0)`);
  if (yPercent) parts.push(`translateY(${yPercent}%)`);
  if (scale !== 1) parts.push(`scale(${scale})`);
  return parts.length > 0 ? parts.join(" ") : "none";
}

/**
 * Animates an element from `from` to its resting state. The start state is
 * held during the delay, and nothing is left behind once it finishes.
 */
export function animateFrom(
  element: Element,
  from: FromState,
  { duration, delay = 0, ease = EASE.power3Out }: TweenOptions
): Animation {
  const start: Keyframe = { transform: toTransform(from) };
  const end: Keyframe = { transform: "none" };
  if (from.opacity !== undefined) {
    start.opacity = from.opacity;
    end.opacity = 1;
  }
  return element.animate([start, end], {
    duration: duration * 1000,
    delay: delay * 1000,
    easing: ease,
    fill: "backwards",
  });
}

export interface RevealOptions extends TweenOptions {
  /** Plays once the trigger's top edge crosses this fraction of the viewport height (0.95 = 95% down). */
  start: number;
  /** Element whose position triggers the reveal; defaults to the animated element. */
  trigger?: Element;
}

/**
 * Offsets an element now and eases it into place the first time its trigger
 * reaches the start line (or immediately if it is already above that line).
 * Content is only ever offset, never hidden. Returns a cleanup function.
 */
export function revealOnScroll(
  element: HTMLElement,
  from: FromState,
  { start, trigger = element, ...tween }: RevealOptions
): () => void {
  if (prefersReducedMotion()) return () => {};

  const held = toTransform(from);
  element.style.transform = held;
  let animation: Animation | null = null;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      const lineY = entry.rootBounds?.bottom ?? window.innerHeight * start;
      if (!entry.isIntersecting && entry.boundingClientRect.top >= lineY) return;

      observer.disconnect();
      element.style.transform = "";
      animation = animateFrom(element, from, tween);
    },
    { rootMargin: `0px 0px -${Math.round((1 - start) * 100)}% 0px`, threshold: 0 }
  );
  observer.observe(trigger);

  return () => {
    observer.disconnect();
    animation?.cancel();
    if (element.style.transform === held) element.style.transform = "";
  };
}
