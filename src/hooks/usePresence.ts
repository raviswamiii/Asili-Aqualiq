"use client";

import { useEffect, useState } from "react";

/**
 * Minimal stand-in for an exit-animation presence wrapper.
 *
 * While `value` is set it is returned as `item`. When `value` clears, the last
 * value stays rendered for `exitMs` with `closing: true` so a CSS exit
 * animation can play on frozen content, then `item` becomes null (unmount).
 */
export function usePresence<T>(
  value: T | null | undefined,
  exitMs: number
): { item: T | null; closing: boolean } {
  const [rendered, setRendered] = useState<T | null>(value ?? null);
  const [previous, setPrevious] = useState<T | null | undefined>(value);

  // Adopt a new value during render (React's "derive state from props" pattern).
  if (value !== previous) {
    setPrevious(value);
    if (value != null) setRendered(value);
  }

  const closing = value == null && rendered !== null;

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => setRendered(null), exitMs);
    return () => window.clearTimeout(timer);
  }, [closing, exitMs]);

  return { item: value ?? rendered, closing };
}
