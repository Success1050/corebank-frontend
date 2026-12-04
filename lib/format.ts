/** Shared display formatters (one place to change locale/currency rules). */

const nairaFormat = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 2 });

export function formatMoney(amount: number, currency = "NGN") {
  if (currency === "NGN") return nairaFormat.format(amount);
  return new Intl.NumberFormat("en", { style: "currency", currency, minimumFractionDigits: 2 }).format(amount);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "23-Nov-2026" (UTC, so server and browser render the same text). */
export function formatShortDate(iso: string) {
  const d = new Date(iso);
  return `${String(d.getUTCDate()).padStart(2, "0")}-${MONTHS[d.getUTCMonth()]}-${d.getUTCFullYear()}`;
}

/** "NGN 4,500,000.00" — currency code style used on account details. */
export function formatAmountWithCode(amount: number, currency = "NGN") {
  return `${currency} ${new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)}`;
}

/** "14 Feb 2024" */
export function formatLongDate(iso: string) {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
