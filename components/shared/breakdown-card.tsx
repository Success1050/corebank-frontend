import { cn } from "@/lib/utils";

import { StatusBadge } from "./status-badge";

type BreakdownTone = "feature" | "neutral";

export type BreakdownItem = {
  label: string;
  amount: string;
  /** 0–100 share of the total */
  percent: number;
};

type BreakdownCardProps = {
  title: string;
  total: string;
  /** e.g. "of deposits" */
  caption: string;
  items: BreakdownItem[];
  tone?: BreakdownTone;
  className?: string;
};

const tones: Record<BreakdownTone, { track: string; bar: string; pct: string; caption: string }> = {
  feature: { track: "bg-feature-lighter", bar: "bg-feature", pct: "text-feature", caption: "text-black" },
  neutral: { track: "bg-faded-lighter", bar: "bg-faded-dark", pct: "text-faded-dark", caption: "text-mid" },
};

/** Figma: "Deposit Summary" / "Withdrawal Summary" — titled grid of progress bars. */
export function BreakdownCard({ title, total, caption, items, tone = "feature", className }: BreakdownCardProps) {
  const t = tones[tone];
  return (
    <article className={cn("flex flex-col gap-8 rounded-2xl bg-card p-5", className)}>
      <header className="flex items-center justify-between gap-3">
        <h3 className="truncate text-base leading-7 font-medium text-deep">{title}</h3>
        <StatusBadge tone={tone}>{total} total</StatusBadge>
      </header>
      <ul className="grid gap-x-7 gap-y-5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.label} className="flex min-w-0 flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 text-sm leading-5 text-black">
              <span className="truncate">{item.label}</span>
              <span className="shrink-0">{item.amount}</span>
            </div>
            <div
              role="progressbar"
              aria-label={item.label}
              aria-valuenow={item.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              className={cn("h-1.5 overflow-hidden rounded-full", t.track)}
            >
              <div className={cn("h-full rounded-full", t.bar)} style={{ width: `${item.percent}%` }} />
            </div>
            <p className="flex gap-1.25 text-sm leading-5">
              <span className={cn("font-medium", t.pct)}>{item.percent}%</span>
              <span className={t.caption}>{caption}</span>
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
