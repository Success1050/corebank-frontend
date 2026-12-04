import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { DetailList, type DetailItem } from "./detail-list";

export type { DetailItem };

type DetailCardProps = {
  title: string;
  items: DetailItem[];
  /** Columns on large screens (Figma uses 3 for account info, 2 elsewhere). */
  columns?: 2 | 3;
  /** Optional header action, e.g. "View Customer Profile". */
  action?: ReactNode;
  className?: string;
};

/** White card with a title and a grid of label/value pairs (Figma account details). */
export function DetailCard({ title, items, columns = 2, action, className }: DetailCardProps) {
  return (
    <section className={cn("flex flex-col gap-5 rounded-xl bg-card px-5 py-4", className)}>
      <header className="flex items-center justify-between gap-4">
        <h2 className="text-base leading-7 font-medium text-deep">{title}</h2>
        {action}
      </header>
      <DetailList items={items} columns={columns} />
    </section>
  );
}
