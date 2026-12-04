"use client";

import { Menu } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useUIStore } from "@/stores/ui-store";

/**
 * Slide-in drawer for phones/tablets (below `lg`).
 * `children` is the server-rendered <SidebarContent />.
 */
export function MobileNav({ children }: { children: ReactNode }) {
  const open = useUIStore((s) => s.mobileNavOpen);
  const setOpen = useUIStore((s) => s.setMobileNavOpen);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="-ml-2 lg:hidden" aria-label="Open menu" />}>
        <Menu className="size-5" />
      </SheetTrigger>
      {/* Closes via overlay tap, Esc, or choosing a link (see NavLinks). */}
      <SheetContent side="left" showCloseButton={false} className="w-68 max-w-[85vw] gap-0 p-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        {children}
      </SheetContent>
    </Sheet>
  );
}
