import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  /** Builds the href for a page, keeping the other URL params. */
  hrefFor: (page: number) => string;
  className?: string;
};

const buttonClass =
  "inline-flex items-center gap-1.25 rounded-lg border border-[#e3e4e6] bg-card p-2 text-sm leading-5 font-medium text-mid outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50";
const disabledClass = "pointer-events-none opacity-50";

/** Figma: "Component 13" — Previous · Page X of Y · Next. Link-based, works without JS. */
export function Pagination({ page, totalPages, hrefFor, className }: PaginationProps) {
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <nav aria-label="Pagination" className={cn("flex flex-col gap-3 border-t border-[#e3e4e6] pt-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <Link
          href={hrefFor(page - 1)}
          aria-disabled={!hasPrev}
          tabIndex={hasPrev ? undefined : -1}
          className={cn(buttonClass, !hasPrev && disabledClass)}
          scroll={false}
        >
          <ArrowLeft className="size-5" aria-hidden />
          <span className="px-1">Previous</span>
        </Link>
        <p className="px-2.5 py-2 text-sm leading-5 font-medium text-deep" aria-current="page">
          Page {page} of {Math.max(totalPages, 1)}
        </p>
        <Link
          href={hrefFor(page + 1)}
          aria-disabled={!hasNext}
          tabIndex={hasNext ? undefined : -1}
          className={cn(buttonClass, !hasNext && disabledClass)}
          scroll={false}
        >
          <span className="px-1">Next</span>
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </div>
    </nav>
  );
}
