"use client";

import { CalendarDays, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUrlParams } from "@/hooks/use-url-params";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

type UrlSelectProps = {
  /** URL search param this select controls. */
  param: string;
  label: string;
  options: readonly Option[];
  /** Label shown when nothing is selected, e.g. "All Types". */
  allLabel: string;
  /** Calendar icon for date pickers. */
  icon?: "calendar";
  className?: string;
};

/** Labelled select that looks like a Figma input and writes to the URL (?param=value). */
export function UrlSelect({ param, label, options, allLabel, icon, className }: UrlSelectProps) {
  const { get, set } = useUrlParams();
  const value = get(param) ?? "";
  const current = options.find((o) => o.value === value);
  const id = `filter-${param}`;

  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <span id={id} className="text-sm leading-5 font-medium text-deep">
        {label}
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-labelledby={id}
          className={cn(
            "flex h-9.5 w-full items-center gap-2 rounded-lg border border-[#c6c9ce] bg-card px-2 text-left text-sm leading-5 text-deep outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring/50 aria-expanded:border-ring",
            current && "border-primary/40",
          )}
        >
          {icon === "calendar" && <CalendarDays className="size-5 shrink-0 text-mid" aria-hidden />}
          <span className="min-w-0 flex-1 truncate">{current?.label ?? allLabel}</span>
          <ChevronDown className="size-5 shrink-0 text-mid" aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-(--anchor-width)">
          <DropdownMenuRadioGroup value={value} onValueChange={(v) => set({ [param]: (v as string) || null })}>
            <DropdownMenuRadioItem value="">{allLabel}</DropdownMenuRadioItem>
            {options.map((o) => (
              <DropdownMenuRadioItem key={o.value} value={o.value}>
                {o.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
