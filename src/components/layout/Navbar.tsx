"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { companyData } from "@/data/companyData";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroLogoExited, setHeroLogoExited] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);

  const mobileOpen = openForPath === pathname;
  const showDesktopBrand = pathname !== "/" || heroLogoExited;

  useEffect(() => {
    const updateVisibility = () => {
      setScrolled(window.scrollY > 28);

      if (pathname !== "/") {
        setHeroLogoExited(true);
        return;
      }

      if (window.innerWidth < 1024) {
        setHeroLogoExited(false);
        return;
      }

      const heroCrest = document.getElementById("home-hero-crest");
      if (!heroCrest) {
        setHeroLogoExited(window.scrollY > 120);
        return;
      }

      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 64;
      const crestRect = heroCrest.getBoundingClientRect();
      setHeroLogoExited(crestRect.bottom <= Math.max(headerHeight - 8, 0));
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const { items, mobileOpenLabel, mobileCloseLabel } =
    companyData.navigation;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 flex items-center transition-[background-color,padding] duration-500 h-14 sm:h-16 md:h-[72px] lg:block lg:h-auto ${
          scrolled
            ? "bg-paper/92 backdrop-blur-md lg:py-3.5"
            : "bg-paper lg:bg-transparent lg:bg-gradient-to-b lg:from-paper/85 lg:via-paper/45 lg:to-transparent lg:py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2.5 sm:gap-3 lg:gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label={companyData.brand.logo.alt}
            className="relative z-50 inline-flex items-center lg:hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
          >
            <BrandLogo compact />
          </Link>

          <motion.div
            initial={false}
            animate={{
              opacity: showDesktopBrand ? 1 : 0,
              y: showDesktopBrand ? 0 : -6,
              scale: showDesktopBrand ? 1 : 0.96,
            }}
            transition={{
              duration: showDesktopBrand ? 0.65 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`hidden lg:block relative z-50 ${showDesktopBrand ? "" : "pointer-events-none"}`}
          >
            <Link
              href="/"
              aria-label={companyData.brand.logo.alt}
              tabIndex={showDesktopBrand ? undefined : -1}
              aria-hidden={!showDesktopBrand}
              className="inline-flex items-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
            >
              <BrandLogo compact />
            </Link>
          </motion.div>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex ml-auto items-center gap-6 lg:gap-9"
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
            className="relative z-50 ml-auto inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-line/30 bg-panel/70 text-ink md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-paper/98 px-6 pt-16 sm:pt-20 pb-10 md:hidden"
          >
            <nav
              aria-label="Mobile primary navigation"
              className="flex flex-col divide-y divide-line/15 border-y border-line/15"
            >
              {items.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 + 0.08, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between py-5 font-editorial text-3xl tracking-wide ${
                        isActive ? "text-gold" : "text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs tracking-[0.2em] uppercase text-accent">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div>
              <p className="text-center text-xs text-muted">
                {companyData.brand.tagline}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
