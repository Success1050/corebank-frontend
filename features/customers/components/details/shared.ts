export { formatWat, money, param, type SearchParams } from "@/features/accounts/components/details/shared";

import type { SearchParams } from "@/features/accounts/components/details/shared";

/** "/customers/cus_0001?tab=x&..." keeping current params and overriding some. */
export function customerHref(id: string, sp: SearchParams, overrides: Record<string, string | null>) {
  const next = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (typeof v === "string") next.set(k, v);
  for (const [k, v] of Object.entries(overrides)) {
    if (v === null) next.delete(k);
    else next.set(k, v);
  }
  const qs = next.toString();
  return qs ? `/customers/${id}?${qs}` : `/customers/${id}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Nov. 12, 1998" (Figma profile date style). */
export function formatDob(iso: string) {
  const d = new Date(iso);
  return `${MONTHS[d.getUTCMonth()]}. ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

/** "09:41:33 | 23-Nov-2026" in WAT; pass seconds=false for "09:41 | …". */
export function stamp(iso: string, seconds = true) {
  const d = new Date(new Date(iso).getTime() + 3_600_000);
  const time = d.toISOString().slice(11, seconds ? 19 : 16);
  return `${time} | ${String(d.getUTCDate()).padStart(2, "0")}-${MONTHS[d.getUTCMonth()]}-${d.getUTCFullYear()}`;
}

/** "Software Designer" → "Software Designer"; masks all but the edges: "234545**3743". */
export function mask(value: string, keepStart = 6, keepEnd = 4) {
  if (value.length <= keepStart + keepEnd) return value;
  return `${value.slice(0, keepStart)}${"*".repeat(Math.min(3, value.length - keepStart - keepEnd))}${value.slice(-keepEnd)}`;
}
