import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Collapsible white card (Figma "Personal Accounts (2)" / "Individuals (0)").
 * Uses native <details>/<summary>: accessible, works without JavaScript.
 */
export function AccordionCard({
  title,
  action,
  defaultOpen = false,
  children,
  className,
}: {
  title: string;
  /** Shown on the right of the header, e.g. "+ Add Account". */
  action?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details open={defaultOpen} className={cn("group rounded-xl bg-card px-4.5 py-4", className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2.5 text-sm leading-5 font-medium text-deep">
          <ChevronRight className="size-5 text-mid transition-transform group-open:rotate-90" aria-hidden />
          {title}
        </span>
        {action}
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}
