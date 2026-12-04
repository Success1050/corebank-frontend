import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type DetailItem = { label: string; value: ReactNode };

const gridCols = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 xl:grid-cols-3" };

/** Grid of small grey labels over values (used in cards and drawers). */
export function DetailList({
  items,
  columns = 2,
  className,
}: {
  items: DetailItem[];
  columns?: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <dl className={cn("grid grid-cols-1 gap-x-11.75 gap-y-6", gridCols[columns], className)}>
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-xs leading-4 text-soft">{item.label}</dt>
          <dd className="text-base leading-6 break-words text-deep">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
