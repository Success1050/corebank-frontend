"use client";

import { toast } from "sonner";

import { toolbarActionClass } from "@/components/shared/toolbar";
import { cn } from "@/lib/utils";

/** Place Hold / Release Hold. TODO: wire to the approval flow once designed. */
export function HoldActions() {
  const soon = (what: string) => toast.info(`${what} is coming soon`);
  return (
    <div className="flex shrink-0 gap-2.5">
      <button type="button" onClick={() => soon("Placing a hold")} className={cn(toolbarActionClass, "h-10 bg-primary px-6.5 text-primary-foreground hover:bg-primary/90")}>
        Place Hold
      </button>
      <button type="button" onClick={() => soon("Releasing a hold")} className={cn(toolbarActionClass, "h-10 bg-muted px-4.5 text-mid hover:bg-faded-lighter")}>
        Release Hold
      </button>
    </div>
  );
}
