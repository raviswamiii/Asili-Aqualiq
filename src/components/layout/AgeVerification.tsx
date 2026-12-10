"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { lockScroll } from "@/lib/scroll";
import { usePresence } from "@/hooks/usePresence";

/** Gate fade, in and out. */
const GATE_FADE_MS = 350;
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

  const visibleState =
    config.enabled && (gateState === "open" || gateState === "declined")
      ? gateState
      : null;
  // Keeps the last screen (question or declined notice) on show while the gate fades out.
  const { item: shownState, closing } = usePresence(visibleState, GATE_FADE_MS);

  return shownState ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-heading"
          data-lenis-prevent
          style={{ "--fade-duration": `${GATE_FADE_MS}ms` } as CSSProperties}
          className={`fixed inset-0 z-50 flex overflow-y-auto overscroll-contain bg-paper/96 backdrop-blur-md px-5 py-8 ${
            closing ? "overlay-exit pointer-events-none" : "overlay-enter"
          }`}
        >
        <div
          style={{ "--from-y": "16px", "--rise-duration": "0.4s" } as CSSProperties}
          className="rise-enter relative m-auto w-full max-w-lg border border-line/35 bg-panel p-8 sm:p-12 text-center shadow-2xl"
        >
          <div className="mb-8 flex justify-center">
            <BrandLogo showSubmark />
          </div>

          {shownState === "open" ? (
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

              <p className="mt-6 text-xs text-muted">{config.notice}</p>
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
        </div>
      </div>
      ) : null;
}
