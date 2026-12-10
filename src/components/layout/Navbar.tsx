"use client";

import Link from "next/link";
import { lockScroll } from "@/lib/scroll";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Menu, X } from "lucide-react";
import { usePresence } from "@/hooks/usePresence";

/** Mobile drawer fade, in and out. */
const DRAWER_FADE_MS = 280;
import { companyData } from "@/data/companyData";
import { HERO_CREST_ID } from "@/components/shared/HeroCrest";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroLogoExited, setHeroLogoExited] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);

  const mobileOpen = openForPath === pathname;
  const { item: drawerVisible, closing: drawerClosing } = usePresence(
    mobileOpen ? true : null,
    DRAWER_FADE_MS
  );
  const showDesktopBrand = heroLogoExited;

  useEffect(() => {
    const updateVisibility = () => {
      setScrolled(window.scrollY > 28);


      if (window.innerWidth < 768) {
        setHeroLogoExited(false);
        return;
      }

      const heroCrest = document.getElementById(HERO_CREST_ID);
      if (!heroCrest) {
        setHeroLogoExited(true);
        return;
      }

      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 64;
      const crestRect = heroCrest.getBoundingClientRect();
      setHeroLogoExited(crestRect.bottom <= Math.max(headerHeight - 8, 0));
    };

    updateVisibility();
    const frame = requestAnimationFrame(updateVisibility);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    return lockScroll();
  }, [mobileOpen]);

  const {
    items,
    mobileOpenLabel,
    mobileCloseLabel,
    primaryNavLabel,
    mobileDrawerLabel,
    mobileNavLabel,
  } = companyData.navigation;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 flex items-center transition-[background-color,padding] duration-500 h-14 sm:h-16 md:block md:h-auto ${
          /* While the hero crest shows, the bar's empty area lets clicks through to it; the links stay clickable */
          showDesktopBrand ? "" : "md:pointer-events-none"
        } ${
          scrolled
            ? "bg-paper/95 md:py-3.5"
            : "bg-paper md:bg-transparent md:bg-gradient-to-b md:from-paper/85 md:via-paper/45 md:to-transparent md:py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2.5 sm:gap-3 lg:gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href={companyData.routes.home}
            aria-label={companyData.brand.homeLinkLabel}
            className="relative z-50 inline-flex items-center md:hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
          >
            <BrandLogo compact />
          </Link>

          <div
            className={`hidden md:block relative z-50 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showDesktopBrand
                ? "opacity-100 translate-y-0 scale-100 duration-[650ms]"
                : "opacity-0 -translate-y-1.5 scale-[0.96] duration-[350ms] pointer-events-none"
            }`}
          >
            <Link
              href={companyData.routes.home}
              aria-label={companyData.brand.homeLinkLabel}
              tabIndex={showDesktopBrand ? undefined : -1}
              aria-hidden={!showDesktopBrand}
              className="inline-flex items-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
            >
              <BrandLogo compact />
            </Link>
          </div>

          <nav
            aria-label={primaryNavLabel}
            className="hidden md:flex ml-auto items-center gap-6 lg:gap-9 pointer-events-auto"
          >
            {items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-2 text-[11px] lg:text-xs tracking-[0.18em] lg:tracking-[0.22em] uppercase transition-colors duration-300 whitespace-nowrap ${
                    isActive
                      ? "text-gold"
                      : "text-ink/80 hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? mobileCloseLabel : mobileOpenLabel}
            className="relative z-50 ml-auto inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-line/25 bg-panel/70 text-gold transition-colors duration-300 hover:border-accent hover:text-ink md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {drawerVisible ? (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={mobileDrawerLabel}
            data-lenis-prevent
            style={{ "--fade-duration": `${DRAWER_FADE_MS}ms` } as CSSProperties}
            className={`fixed inset-0 z-30 flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-paper/98 px-6 pt-16 sm:pt-20 pb-10 md:hidden ${
              drawerClosing ? "overlay-exit pointer-events-none" : "overlay-enter"
            }`}
          >
            <nav
              aria-label={mobileNavLabel}
              className="flex flex-col divide-y divide-line/15 border-y border-line/15"
            >
              {items.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <div
                    key={item.href}
                    className="rise-enter"
                    style={
                      {
                        "--from-x": "-12px",
                        "--from-y": "0px",
                        "--rise-duration": "0.3s",
                        "--rise-delay": `${idx * 0.05 + 0.08}s`,
                      } as CSSProperties
                    }
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between py-5 font-editorial text-3xl tracking-wide ${
                        isActive ? "text-gold" : "text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </div>
                );
              })}
            </nav>

            <div>
              <p className="text-center text-xs text-muted">
                {companyData.brand.tagline}
              </p>
            </div>
          </div>
        ) : null}
    </>
  );
}
