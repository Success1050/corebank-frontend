import { ArrowBigDown, ArrowBigUp } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type Tone = "neutral" | "success" | "information" | "warning" | "danger" | "feature" | "highlight";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-faded-lighter text-faded",
  success: "bg-success-lighter text-success",
  information: "bg-information-lighter text-information",
  warning: "bg-warning-lighter text-warning",
  danger: "bg-danger-lighter text-danger",
  feature: "bg-feature-lighter text-feature",
  highlight: "bg-highlight-lighter text-highlight",
};

type StatusBadgeProps = {
  tone?: Tone;
  /** Shows an up/down arrow before the text (Figma: arrow-big-up / arrow-big-down). */
  trend?: "up" | "down";
  children: ReactNode;
  className?: string;
};

/** Figma: "Badge[v1]" — small rounded pill used for statuses and deltas. */
export function StatusBadge({ tone = "neutral", trend, children, className }: StatusBadgeProps) {
  const Arrow = trend === "up" ? ArrowBigUp : trend === "down" ? ArrowBigDown : null;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-xs leading-4 font-medium whitespace-nowrap",
        toneClasses[tone],
        className,
      )}
    >
      {Arrow && <Arrow className="size-3.75 fill-current" aria-hidden />}
      {children}
    </span>
  );
}
