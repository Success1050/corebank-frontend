/**
 * Shared button class strings. Kept in a plain (non-"use client") module so
 * both Server and Client Components can import them as real strings.
 */

/** Figma outline toolbar button (Filter / Sort by / Account Type…). */
export const toolbarButtonClass =
  "inline-flex h-9.5 items-center justify-center gap-1.25 rounded-lg border border-[#c6c9ce] bg-card p-2 text-sm leading-5 font-medium whitespace-nowrap text-mid outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 aria-expanded:bg-muted";

/** Figma solid toolbar buttons (Create… / Import…). */
export const toolbarActionClass =
  "inline-flex h-11 items-center justify-center gap-1 rounded-[10px] p-3 text-sm leading-5 font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50";
