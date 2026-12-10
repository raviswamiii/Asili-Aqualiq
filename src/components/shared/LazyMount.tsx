"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface LazyMountProps {
  children: ReactNode;
  /** Classes for the wrapper; it must keep the slot's box (e.g. `absolute inset-0`). */
  className?: string;
  /** How far ahead of the viewport to mount. */
  rootMargin?: string;
}

/**
 * Renders its children (a below-fold image) only once the slot nears the viewport.
 *
 * Chrome's native `loading="lazy"` starts fetching thousands of pixels below the fold,
 * so on phones the product shots competed with the hero image for bandwidth. This
 * holds them back until they are about to scroll in. Visitors and crawlers without
 * JavaScript get the image from the <noscript> copy.
 */
export function LazyMount({
  children,
  className = "absolute inset-0",
  rootMargin = "250px 0px",
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, shown]);

  return (
    <div ref={ref} className={className}>
      {shown ? children : <noscript>{children}</noscript>}
    </div>
  );
}
