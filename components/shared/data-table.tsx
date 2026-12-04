import type { ReactNode } from "react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type Column<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Shown instead of the table body when there are no rows. */
  empty?: ReactNode;
  /** Minimum table width before it scrolls sideways on small screens. */
  minWidth?: string;
  className?: string;
};

/**
 * Figma-styled table (grey header, 14px medium grey text, #E3E4E6 row lines).
 * Server-friendly: no client JS. Use for read-only lists.
 */
export function DataTable<T>({ columns, rows, rowKey, empty, minWidth = "min-w-150", className }: DataTableProps<T>) {
  if (rows.length === 0 && empty) return <>{empty}</>;

  return (
    <Table className={cn(minWidth, "tracking-heading", className)}>
      <TableHeader>
        <TableRow className="border-0 hover:bg-transparent">
          {columns.map((c) => (
            <TableHead key={c.header} className="h-10 bg-muted px-3 py-2 text-sm font-medium text-mid">
              {c.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={rowKey(row)} className="border-b border-[#e3e4e6] hover:bg-muted/40">
            {columns.map((c) => (
              <TableCell key={c.header} className={cn("px-3 py-5 text-sm leading-5 font-medium text-mid", c.className)}>
                {c.cell(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Grey rounded box with a centered "nothing here" message (Figma empty state). */
export function EmptyBox({ title, description, className }: { title: string; description: string; className?: string }) {
  return (
    <div className={cn("flex min-h-25 items-center justify-center rounded-lg bg-muted px-6 py-5 text-center", className)}>
      <div className="max-w-58 space-y-1">
        <p className="text-base leading-7 font-medium text-grey-800">{title}</p>
        <p className="text-sm leading-5 text-grey-500">{description}</p>
      </div>
    </div>
  );
}

/** White card with a title, optional subtitle and any content (usually a DataTable). */
export function TableCard({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex flex-col gap-5 rounded-xl bg-card px-5 pt-4 pb-4", className)}>
      <header className="space-y-1">
        <h2 className="text-base leading-7 font-medium text-deep">{title}</h2>
        {description && <p className="text-sm leading-5 text-soft">{description}</p>}
      </header>
      {children}
    </section>
  );
}
