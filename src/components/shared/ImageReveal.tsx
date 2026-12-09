"use client";

import Image from "next/image";
import { useRef } from "react";
import { registerGsap } from "@/animations/gsapConfig";
import { animateImageCurtain } from "@/animations/scrollAnimations";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface ImageRevealProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspectClass?: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  className?: string;
  imageClassName?: string;
  caption?: string;
}

export function ImageReveal({
  src,
  alt,
  sizes,
  priority = false,
  aspectClass = "aspect-[4/3]",
  objectPosition = "object-center",
  objectFit = "cover",
  className = "",
  imageClassName = "",
  caption,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || priority) return;

    const gsap = registerGsap();
    const ctx = gsap.context(() => {
      animateImageCurtain(container, imageWrapRef.current);
    }, containerRef);

    return () => ctx.revert();
  }, [priority]);

  const fitClass = objectFit === "contain" ? "object-contain" : "object-cover";

  return (
    <figure className={`relative ${className}`}>
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-paper border border-line/20 ${aspectClass}`}
      >
        <div
          ref={imageWrapRef}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className={`${fitClass} ${objectPosition} ${imageClassName}`}
          />
        </div>
      </div>

      {caption ? (
        <figcaption className="mt-3 text-xs tracking-[0.14em] uppercase text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
