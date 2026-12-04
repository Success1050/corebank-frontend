"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";

import { isActivePath, navSections } from "./nav-config";

/** Sectioned sidebar navigation (Figma: "Main Nav" / "Sidebar Items"). */
export function NavLinks() {
  const pathname = usePathname();
  const closeMobileNav = useUIStore((s) => s.setMobileNavOpen);
  return <NavList pathname={pathname} onNavigate={() => closeMobileNav(false)} />;
}

/**
 * Pure markup. Rendered without `pathname` as the prerendered fallback
 * (reading the URL must happen inside <Suspense> on dynamic routes).
 */
export function NavList({ pathname, onNavigate }: { pathname?: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-5">
      {navSections.map((section) => (
        <div key={section.label} className="flex flex-col gap-2">
          <p className="p-1 text-xs leading-3.5 font-medium text-soft uppercase">{section.label}</p>
          <ul className="flex flex-col gap-1">
            {section.items.map(({ href, title, icon: Icon }) => {
              const active = pathname ? isActivePath(pathname, href) : false;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-2 text-sm leading-5 font-medium text-mid transition-colors outline-none hover:bg-muted hover:text-deep focus-visible:ring-2 focus-visible:ring-ring/50",
                      active && "bg-primary-lighter text-primary hover:bg-primary-lighter hover:text-primary",
                    )}
                  >
                    <Icon className="size-5 shrink-0" aria-hidden />
                    <span className="truncate">{title}</span>
                    {active && <ChevronRight className="ml-auto size-5 shrink-0" aria-hidden />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
