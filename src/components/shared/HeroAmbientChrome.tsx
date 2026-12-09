import type { HeritageHighlight } from "@/types/company";

/**
 * Subtle crimson-to-accent back-bar aura shared across subpage hero sections for editorial depth.
 */
export function HeroAmbientChrome() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.13)_0%,rgba(240,194,75,0.05)_40%,transparent_68%)] blur-2xl"
    />
  );
}

interface HeroSpecStripProps {
  items: HeritageHighlight[];
  className?: string;
}

/** Compact architectural hairline strip displaying 2–3 provenance details beneath hero CTAs. */
export function HeroSpecStrip({ items, className = "" }: HeroSpecStripProps) {
  return (
    <div
      className={`mt-8 sm:mt-10 flex flex-wrap items-start gap-x-8 gap-y-4 border-t border-line/25 pt-5 ${className}`}
    >
      {items.map((item) => (
        <div key={item.label} className="space-y-1">
          <p className="text-[10px] tracking-[0.22em] uppercase text-accent">
            {item.label}
          </p>
          <p className="font-editorial text-base sm:text-lg text-ink/95 leading-snug">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
