"use client";

import { Plus } from "lucide-react";
import Link from "next/link";

import { SearchInput } from "@/components/shared/search-input";
import { toolbarActionClass, UrlFilter } from "@/components/shared/toolbar";
import { cn } from "@/lib/utils";

import { accountStatuses, accountTypes, currencies } from "../types";

/** Search · Account Type · Status · Currency | Create New Account */
export function AccountsToolbar() {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3 sm:gap-4.5">
        <SearchInput placeholder="Search account no. or customer" className="w-full sm:w-97" />
        <UrlFilter param="type" label="Account Type" options={accountTypes} />
        <UrlFilter param="status" label="Status" options={accountStatuses} />
        <UrlFilter param="currency" label="Currency" options={currencies} />
      </div>
      <Link href="/accounts/new" className={cn(toolbarActionClass, "bg-primary text-primary-foreground hover:bg-primary/90")}>
        <Plus className="size-5" aria-hidden />
        <span className="px-1">Create New Account</span>
      </Link>
    </div>
  );
}
