"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { lockScroll } from "@/lib/scroll";
import { AnimatePresence, motion } from "motion/react";
import { companyData } from "@/data/companyData";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Button } from "@/components/shared/Button";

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
      return lockScroll();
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
          data-lenis-prevent
          className="fixed inset-0 z-50 flex overflow-y-auto overscroll-contain bg-paper/96 backdrop-blur-md px-5 py-8"
        >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative m-auto w-full max-w-lg border border-line/35 bg-panel p-8 sm:p-12 text-center shadow-2xl"
        >
          <div className="mb-8 flex justify-center">
            <BrandLogo showSubmark />
          </div>

          {gateState === "open" ? (
            <>
              <h2
                id="age-gate-heading"
                className="font-editorial text-3xl sm:text-4xl text-ink"
              >
                {config.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {config.message}
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Button
                  onClick={handleConfirm}
                  variant="primary"
                  className="w-full"
                >
                  {config.confirmLabel}
                </Button>
                <Button
                  onClick={handleDecline}
                  variant="secondary"
                  className="w-full"
                >
                  {config.declineLabel}
                </Button>
              </div>

              <p className="mt-6 text-xs text-muted/75">{config.notice}</p>
            </>
          ) : (
            <>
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
                <Button
                  onClick={() => setSessionOverride("open")}
                  variant="secondary"
                >
                  {config.reconsiderLabel}
                </Button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
