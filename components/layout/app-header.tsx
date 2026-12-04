import { Bell, Search } from "lucide-react";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";

import { HeaderTitle, HeaderTitleSkeleton } from "./header-title";
import { MobileNav } from "./mobile-nav";
import { RefreshButton } from "./refresh-button";
import { SidebarContent } from "./sidebar-content";

/** Figma: "Page Header" */
export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-2 bg-card px-4 py-4 sm:gap-3 md:px-8">
      <MobileNav>
        <SidebarContent />
      </MobileNav>
      {/* Reads the URL, so it must stream inside Suspense on dynamic routes. */}
      <Suspense fallback={<HeaderTitleSkeleton />}>
        <HeaderTitle />
      </Suspense>
      <Button variant="ghost" size="icon-lg" aria-label="Search" className="text-mid max-sm:hidden">
        <Search className="size-5" />
      </Button>
      <Button variant="ghost" size="icon-lg" aria-label="Notifications" className="text-mid">
        <Bell className="size-5" />
      </Button>
      <RefreshButton />
    </header>
  );
}
