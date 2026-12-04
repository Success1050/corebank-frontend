import Link from "next/link";

import { cn } from "@/lib/utils";

type Tab = { value: string; label: string };

type TabNavProps = {
  tabs: readonly Tab[];
  active: string;
  /** Builds the link for a tab (tabs live in the URL, e.g. ?tab=balance). */
  hrefFor: (value: string) => string;
  label: string;
  className?: string;
};

/** Figma "Tab Menu Horizontal": underlined tabs in a white card. Link-based, server-rendered. */
export function TabNav({ tabs, active, hrefFor, label, className }: TabNavProps) {
  return (
    <nav aria-label={label} className={cn("overflow-x-auto rounded-xl bg-card", className)}>
      <ul className="flex min-w-max gap-9.75 border-b border-[#e3e4e6] px-3.5 pt-3.5">
        {tabs.map((tab) => {
          const isActive = tab.value === active;
          return (
            <li key={tab.value}>
              <Link
                href={hrefFor(tab.value)}
                replace
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "-mb-px block border-b-2 pb-3.5 text-sm leading-5 font-medium whitespace-nowrap outline-none transition-colors focus-visible:text-deep",
                  isActive ? "border-primary text-deep" : "border-transparent text-mid hover:text-deep",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
