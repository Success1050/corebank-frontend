"use client";

import { cn } from "@/lib/utils";

type SegmentedControlProps<T extends string> = {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
};

/** Figma: "Segmented Control" — pill switcher (Week/Month/Year, All/Deposit/Withdraw). */
export function SegmentedControl<T extends string>({ options, value, onChange, label, className }: SegmentedControlProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex gap-1 rounded-[10px] bg-muted p-1", className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex-1 rounded-md p-1 text-sm leading-5 font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:w-23.5 sm:flex-none",
              active ? "bg-card text-deep shadow-[0_1px_2px_rgb(0_0_0/0.05)]" : "text-soft hover:text-mid",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
