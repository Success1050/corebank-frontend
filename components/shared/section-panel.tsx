import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { EmptyMessage } from "./empty-message";

type SectionPanelProps = {
  title: string;
  /** Renders the "See All" link in the header. */
  href?: string;
  children: ReactNode;
  className?: string;
};

/** Orange-headed list panel (Quick Link / Notifications / Recent Activities). */
export function SectionPanel({ title, href, children, className }: SectionPanelProps) {
  return (
    <section className={cn("flex flex-col overflow-hidden rounded-xl bg-card", className)}>
      <header className="flex items-center gap-2 bg-primary px-3.5 py-2.5 text-primary-foreground">
        <h2 className="flex-1 truncate text-base leading-7 font-medium">{title}</h2>
        {href && (
          <Link
            href={href}
            className="shrink-0 rounded-sm text-sm leading-5 font-medium underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            See All
          </Link>
        )}
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
    </section>
  );
}

/** Centered empty message used inside a SectionPanel. */
export function SectionPanelEmpty({ title, description }: { title: string; description: string }) {
  return <EmptyMessage title={title} description={description} className="[&>div]:max-w-58" />;
}
