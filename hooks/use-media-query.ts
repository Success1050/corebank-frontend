"use client";

import { useSyncExternalStore } from "react";

/**
 * Prefer Tailwind responsive classes (`md:`, `lg:`) for layout. Use this only
 * when *behaviour* must differ by screen size (e.g. Dialog vs. Sheet).
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    () => window.matchMedia(query).matches,
    () => false, // server snapshot
  );
}

export const useIsMobile = () => useMediaQuery("(max-width: 767px)");
