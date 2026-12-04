"use client";

import { Ban, ChevronDown, FileText, PencilLine, Snowflake } from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/**
 * Dark "Actions" menu in the customer header.
 * TODO: Figma doesn't show the menu items yet — these are sensible defaults that
 * show a "coming soon" toast until each flow is designed.
 */
export function CustomerActions() {
  const soon = (what: string) => () => toast.info(`${what} is coming soon`);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex h-11 items-center gap-2 rounded-lg bg-deep px-6 text-sm leading-5 font-medium text-white outline-none transition-colors hover:bg-deep/90 focus-visible:ring-2 focus-visible:ring-ring/50">
        Actions
        <ChevronDown className="size-5" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onClick={soon("Editing customers")}>
          <PencilLine />
          Edit customer
        </DropdownMenuItem>
        <DropdownMenuItem onClick={soon("Customer statements")}>
          <FileText />
          Generate statement
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={soon("Freezing customers")}>
          <Snowflake />
          Freeze customer
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onClick={soon("Deactivating customers")}>
          <Ban />
          Deactivate customer
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
