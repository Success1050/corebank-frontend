import { cn } from "@/lib/utils";

type RadialProgressProps = {
  /** 0–100 */
  value: number;
  className?: string;
  /** Where the arc starts, in degrees clockwise from 3 o'clock (Figma ≈ -140°). */
  startAngle?: number;
  label?: string;
};

// Geometry taken from the Figma ring (184.864px, 17.46px band).
const SIZE = 184.864;
const BAND = 17.4593;
const RADIUS = (SIZE - BAND) / 2;
const CENTER = SIZE / 2;
const MARKER_LENGTH = 14.8;
const MARKER_WIDTH = 2.9;

/**
 * Donut gauge used by the dashboard stat cards. Fills an arc for `value` and
 * draws the thin end marker from the design (the only thing visible at 0%).
 * Scales fluidly — size it with width classes on the parent.
 */
export function RadialProgress({ value, className, startAngle = -140, label }: RadialProgressProps) {
  const pct = Math.min(100, Math.max(0, value));
  const endAngle = ((startAngle + (pct / 100) * 360) * Math.PI) / 180;
  const inner = RADIUS - MARKER_LENGTH / 2;
  const outer = RADIUS + MARKER_LENGTH / 2;

  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label}
      className={cn("relative aspect-square w-full max-w-[184.864px]", className)}
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full" aria-hidden>
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" strokeWidth={BAND} className="stroke-muted" />
        {pct > 0 && (
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            strokeWidth={BAND}
            pathLength={100}
            strokeDasharray={`${pct} 100`}
            transform={`rotate(${startAngle} ${CENTER} ${CENTER})`}
            className="stroke-primary transition-[stroke-dasharray] duration-700"
          />
        )}
        <line
          x1={CENTER + inner * Math.cos(endAngle)}
          y1={CENTER + inner * Math.sin(endAngle)}
          x2={CENTER + outer * Math.cos(endAngle)}
          y2={CENTER + outer * Math.sin(endAngle)}
          strokeWidth={MARKER_WIDTH}
          strokeLinecap="round"
          className="stroke-primary"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xl leading-8 tracking-paragraph text-black">
        {Math.round(pct)}%
      </span>
    </div>
  );
}
