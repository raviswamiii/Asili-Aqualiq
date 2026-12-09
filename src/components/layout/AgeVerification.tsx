"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { companyData } from "@/data/companyData";
import { BrandLogo } from "@/components/shared/BrandLogo";

interface StoredVerification {
  verified: boolean;
  expiresAt: number;
}

const noopSubscribe = () => () => {};

function isStoredVerified(storageKey: string): boolean {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as StoredVerification;
    return Boolean(parsed.verified && parsed.expiresAt > Date.now());
  } catch {
    return false;
  }
}

export function AgeVerification() {
  const config = companyData.ageVerification;
  const [sessionOverride, setSessionOverride] = useState<
    "verified" | "declined" | "open" | null
  >(null);

  const initialCheck = useSyncExternalStore<"checking" | "open" | "verified">(
    noopSubscribe,
    () => {
      if (!config.enabled) return "verified";
      return isStoredVerified(config.storageKey) ? "verified" : "open";
    },
    () => "checking"
  );

  const gateState = sessionOverride ?? initialCheck;

  useEffect(() => {
    if (gateState === "open" || gateState === "declined") {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [gateState]);

  const handleConfirm = () => {
    try {
      const ttlMs = config.persistenceDays * 24 * 60 * 60 * 1000;
      const payload: StoredVerification = {
        verified: true,
        expiresAt: Date.now() + ttlMs,
      };
      window.localStorage.setItem(config.storageKey, JSON.stringify(payload));
    } catch {
      // Proceed for current session if storage is blocked
    }
    setSessionOverride("verified");
  };

  const handleDecline = () => {
    setSessionOverride("declined");
  };

  const isVisible =
    config.enabled && gateState !== "checking" && gateState !== "verified";

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-paper/96 backdrop-blur-md px-5 py-8"
        >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-lg border border-line/35 bg-panel p-8 sm:p-12 text-center shadow-2xl"
        >
          <div className="mb-8 flex justify-center">
            <BrandLogo showSubmark />
          </div>

          {gateState === "open" ? (
            <>
              <p className="text-eyebrow text-accent mb-3">
                {config.eyebrow} · {config.minimumAge}+
              </p>
              <h2
                id="age-gate-heading"
                className="font-editorial text-3xl sm:text-4xl text-ink"
              >
                {config.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {config.message}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center">
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="min-h-[46px] flex-1 border border-line/80 bg-accent/20 px-6 py-3 text-xs tracking-[0.2em] uppercase text-ink transition-colors hover:bg-accent/35 hover:border-gold cursor-pointer"
                >
                  {config.confirmLabel}
                </button>
                <button
                  type="button"
                  onClick={handleDecline}
                  className="min-h-[46px] flex-1 border border-line/20 bg-transparent px-6 py-3 text-xs tracking-[0.2em] uppercase text-muted transition-colors hover:border-line/50 hover:text-ink cursor-pointer"
                >
                  {config.declineLabel}
                </button>
              </div>

              <p className="mt-6 text-xs text-muted/75">{config.notice}</p>
            </>
          ) : (
            <>
              <p className="text-eyebrow text-accent mb-3">
                {config.eyebrow}
              </p>
              <h2
                id="age-gate-heading"
                className="font-editorial text-3xl sm:text-4xl text-ink"
              >
                {config.declinedHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {config.declinedMessage}
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSessionOverride("open")}
                  className="min-h-[44px] border border-line/25 px-6 py-3 text-xs tracking-[0.2em] uppercase text-gold transition-colors hover:border-accent cursor-pointer"
                >
                  {config.reconsiderLabel}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
