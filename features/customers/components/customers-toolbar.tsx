"use client";

import { ChevronDown, Download, ListFilter, ListStart, Plus } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { SearchInput } from "@/components/shared/search-input";
import { toolbarActionClass, toolbarButtonClass } from "@/components/shared/toolbar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUrlParams } from "@/hooks/use-url-params";
import { cn } from "@/lib/utils";

import { customerSorts, type CustomerSort } from "../types";

/** Search · Filter · Sort by | Import Customer · Create Customer */
export function CustomersToolbar() {
  const { get, set } = useUrlParams();
  const sort = (get("sort") as CustomerSort | null) ?? "newest";

  // TODO: no Figma design yet for the filter panel / import flow.
  const comingSoon = (feature: string) => toast.info(`${feature} is coming soon`);

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3 sm:gap-4.5">
        <SearchInput placeholder="Search customers" className="w-full sm:w-97" />
        <button type="button" className={cn(toolbarButtonClass, "w-24.75")} onClick={() => comingSoon("Filtering")}>
          <ListFilter className="size-5" aria-hidden />
          <span className="px-1">Filter</span>
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger className={toolbarButtonClass}>
            <ListStart className="size-5" aria-hidden />
            <span className="px-1">Sort by</span>
            <ChevronDown className="size-5" aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-44">
            <DropdownMenuRadioGroup value={sort} onValueChange={(v) => set({ sort: v as CustomerSort })}>
              {customerSorts.map((s) => (
                <DropdownMenuRadioItem key={s.value} value={s.value}>
                  {s.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-2 sm:flex">
        <button
          type="button"
          className={cn(toolbarActionClass, "bg-muted text-mid hover:bg-faded-lighter")}
          onClick={() => comingSoon("Customer import")}
        >
          <Download className="size-5" aria-hidden />
          <span className="px-1">Import Customer</span>
        </button>
        <Link href="/customers/new" className={cn(toolbarActionClass, "bg-primary text-primary-foreground hover:bg-primary/90")}>
          <Plus className="size-5" aria-hidden />
          <span className="px-1">Create Customer</span>
        </Link>
      </div>
    </div>
  );
}
