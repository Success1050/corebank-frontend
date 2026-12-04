import type { Tone } from "@/components/shared/status-badge";
import { formatAmountWithCode } from "@/lib/format";

import type { AccountStatus, TransactionStatus } from "../../types";

export type SearchParams = Record<string, string | string[] | undefined>;

export const accountStatusTone: Record<AccountStatus, Tone> = { active: "success", dormant: "neutral", frozen: "danger" };
export const txnStatusTone: Record<TransactionStatus, Tone> = { successful: "success", pending: "warning", failed: "danger" };

export const money = (n: number, currency = "NGN") => formatAmountWithCode(n, currency);

export const labelOf = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((o) => o.value === v)?.label ?? v;

export const param = (sp: SearchParams, key: string) => (typeof sp[key] === "string" ? (sp[key] as string) : undefined);

/** "/accounts/123?tab=x&..." keeping the given params and overriding some. */
export function detailsHref(accountNumber: string, sp: SearchParams, overrides: Record<string, string | null>) {
  const next = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (typeof v === "string") next.set(k, v);
  for (const [k, v] of Object.entries(overrides)) {
    if (v === null) next.delete(k);
    else next.set(k, v);
  }
  const qs = next.toString();
  return qs ? `/accounts/${accountNumber}?${qs}` : `/accounts/${accountNumber}`;
}

/** "30 Nov 2026, 09:41 WAT" — Nigeria is UTC+1 all year. */
export function formatWat(iso: string, withTime = true) {
  const d = new Date(new Date(iso).getTime() + 3_600_000);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const date = `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  if (!withTime) return date;
  return `${date}, ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")} WAT`;
}
