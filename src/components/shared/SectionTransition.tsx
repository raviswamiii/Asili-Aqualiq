"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { EASE, revealOnScroll } from "@/animations/motion";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function SectionTransition({
  children,
  className = "",
  delay = 0,
  y = 24,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Subtle editorial rise once the block's top passes 95% of the viewport; never hidden.
    return revealOnScroll(el, { y }, {
      start: 0.95,
      duration: 0.85,
      delay,
      ease: EASE.power3Out,
    });
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
