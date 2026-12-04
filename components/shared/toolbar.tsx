"use client";

import { Check, ChevronDown, ListFilter } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUrlParams } from "@/hooks/use-url-params";
import { cn } from "@/lib/utils";

import { toolbarButtonClass } from "./button-styles";

export { toolbarActionClass, toolbarButtonClass } from "./button-styles";


type Option = { value: string; label: string };

/**
 * Dropdown filter bound to a URL search param (e.g. ?status=active).
 * Shows the active value in the button and an "All" option to clear it.
 */
export function UrlFilter({ param, label, options }: { param: string; label: string; options: readonly Option[] }) {
  const { get, set } = useUrlParams();
  const value = get(param) ?? "";
  const active = options.find((o) => o.value === value);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn(toolbarButtonClass, active && "border-primary/40 bg-primary-lighter text-primary")}>
        <ListFilter className="size-5" aria-hidden />
        <span className="px-1">
          {label}
          {active && <span className="font-normal">: {active.label}</span>}
        </span>
        {active ? <Check className="size-4" aria-hidden /> : <ChevronDown className="size-4 opacity-60" aria-hidden />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-44">
        <DropdownMenuRadioGroup value={value} onValueChange={(v) => set({ [param]: (v as string) || null })}>
          <DropdownMenuRadioItem value="">All</DropdownMenuRadioItem>
          {options.map((o) => (
            <DropdownMenuRadioItem key={o.value} value={o.value}>
              {o.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
