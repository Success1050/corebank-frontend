import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { StatusBadge, type Tone } from "./status-badge";

export type MetricCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  badge?: { text: string; tone?: Tone; trend?: "up" | "down" };
  className?: string;
};

/** Figma: "Stat/Number/Filled" — icon + badge on top, label and big number below. */
export function MetricCard({ icon: Icon, label, value, badge, className }: MetricCardProps) {
  return (
    <article className={cn("flex flex-col gap-8 rounded-2xl bg-card p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-mid">
          <Icon className="size-5" aria-hidden />
        </span>
        {badge && (
          <StatusBadge tone={badge.tone} trend={badge.trend} className="min-w-0 truncate">
            {badge.text}
          </StatusBadge>
        )}
      </div>
      <div className="min-w-0 space-y-1">
        <p className="text-sm leading-5 text-mid">{label}</p>
        <p className="truncate text-[1.75rem] leading-9.5 font-medium text-deep">{value}</p>
      </div>
    </article>
  );
}
