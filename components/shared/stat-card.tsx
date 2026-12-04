import { cn } from "@/lib/utils";

import { RadialProgress } from "./radial-progress";
import { StatusBadge } from "./status-badge";

export type StatCardProps = {
  title: string;
  description: string;
  /** 0–100 */
  value: number;
  /** Small pill on the right (e.g. change vs. yesterday). Defaults to `value%`. */
  badge?: string;
  className?: string;
};

/** Figma: "Stat/Radar/Filled" */
export function StatCard({ title, description, value, badge, className }: StatCardProps) {
  return (
    <article className={cn("flex flex-col items-center gap-8 rounded-2xl bg-card p-5", className)}>
      <header className="flex w-full items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="truncate text-base leading-7 font-medium text-deep">{title}</h3>
          <p className="text-sm leading-5 text-mid">{description}</p>
        </div>
        <StatusBadge>{badge ?? `${Math.round(value)}%`}</StatusBadge>
      </header>
      <RadialProgress value={value} label={title} />
    </article>
  );
}
