"use client";

import { useState } from "react";

import { SegmentedControl } from "@/components/shared/segmented-control";
import { cn } from "@/lib/utils";

import type { ActivityPoint, ActivityRange } from "../types";

const ranges = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
] as const;

const rangeCaption: Record<ActivityRange, string> = {
  week: "Last 7 Days",
  month: "Last 4 Weeks",
  year: "Last 12 Months",
};

// Series order = stack order top → bottom (Figma "Stack Bar Chart").
const series = [
  { key: "deposit", label: "Deposit", className: "bg-information" },
  { key: "withdraw", label: "Withdraw", className: "bg-information-light" },
  { key: "loan", label: "Loan", className: "bg-feature" },
] as const;

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const full = new Intl.NumberFormat("en");

/** Picks a "nice" axis step (1, 2, 2.5, 5 × 10ⁿ) giving at most ~7 intervals. */
function niceScale(max: number) {
  const rough = Math.max(max, 1) / 7;
  const pow = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= rough) ?? 10 * pow;
  const top = Math.ceil(max / step) * step;
  return { top, ticks: Array.from({ length: top / step + 1 }, (_, i) => i * step) };
}

/** Figma: "Chart" — Transaction Activity stacked bar chart. */
export function TransactionActivityChart({ data }: { data: Record<ActivityRange, ActivityPoint[]> }) {
  const [range, setRange] = useState<ActivityRange>("year");
  const points = data[range];
  const totals = points.map((p) => p.deposit + p.withdraw + p.loan);
  const { top, ticks } = niceScale(Math.max(...totals));
  const grandTotal = totals.reduce((a, b) => a + b, 0);

  return (
    <section aria-labelledby="activity-title" className="flex flex-col gap-8 rounded-2xl bg-card p-5">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 id="activity-title" className="text-base leading-7 font-medium text-deep">
              Transaction Activity
            </h3>
            <p className="text-sm leading-5 text-mid">See transaction trend around your system</p>
          </div>
          <SegmentedControl label="Time range" options={ranges} value={range} onChange={setRange} />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm leading-5 text-mid">{rangeCaption[range]}</p>
            <p className="text-base leading-7 font-medium text-deep">{full.format(grandTotal)}</p>
          </div>
          <ul className="flex flex-wrap gap-x-10 gap-y-2" aria-label="Legend">
            {series.map((s) => (
              <li key={s.key} className="flex items-center gap-2 text-sm leading-5 font-medium text-deep">
                <span className={cn("size-5 rounded-sm", s.className)} aria-hidden />
                {s.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Visual chart (screen readers get the table below instead). */}
      <div aria-hidden className="grid h-79 grid-cols-[auto_1fr] grid-rows-[1fr_auto] gap-x-3 gap-y-3 lg:gap-x-8.75">
        <div className="relative w-6 text-xs leading-4 text-soft">
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(t / top) * 100}%` }}>
              {compact.format(t).toLowerCase()}
            </span>
          ))}
        </div>
        <div className="flex h-full items-end gap-1.5 sm:gap-3 lg:gap-6">
          {points.map((p, i) => {
            const total = totals[i];
            const edge = i < 2 ? "left-0" : i > points.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2";
            return (
              <div key={p.label} className="group relative flex h-full flex-1 flex-col justify-end">
                <div
                  className="flex flex-col gap-0.5 transition-[height] duration-500"
                  style={{ height: `${(total / top) * 100}%` }}
                >
                  {series.map((s) => (
                    <div
                      key={s.key}
                      className={cn("min-h-px transition-opacity group-hover:opacity-90", s.className)}
                      style={{ flex: `${p[s.key]} 1 0` }}
                    />
                  ))}
                </div>
                {/* Hover tooltip */}
                <div
                  className={cn(
                    "pointer-events-none absolute z-10 w-max rounded-lg border bg-popover px-3 py-2 text-xs opacity-0 shadow-md transition-opacity group-hover:opacity-100",
                    edge,
                  )}
                  style={{ bottom: `calc(${(total / top) * 100}% + 8px)` }}
                >
                  <p className="mb-1 font-medium text-deep">{p.label}</p>
                  {series.map((s) => (
                    <p key={s.key} className="flex items-center gap-2 text-mid">
                      <span className={cn("h-0.5 w-3 rounded-full", s.className)} />
                      <span className="font-medium text-deep">{full.format(p[s.key])}</span>
                      {s.label}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div />
        <div className="flex gap-1.5 sm:gap-3 lg:gap-6">
          {points.map((p) => (
            <span key={p.label} className="flex-1 text-center text-[10px] leading-4 whitespace-nowrap text-soft sm:text-xs">
              {p.label}
            </span>
          ))}
        </div>
      </div>

      <table className="sr-only">
        <caption>Transaction activity, {rangeCaption[range]}</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            {series.map((s) => (
              <th key={s.key} scope="col">
                {s.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {points.map((p) => (
            <tr key={p.label}>
              <th scope="row">{p.label}</th>
              {series.map((s) => (
                <td key={s.key}>{full.format(p[s.key])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
