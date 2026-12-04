import { Suspense } from "react";

import { requireUser } from "@/lib/server/auth";

import { NavLinks, NavList } from "./nav-links";
import { SidebarUser, SidebarUserSkeleton } from "./sidebar-user";
import { TenantSwitcher } from "./tenant-switcher";

/**
 * Sidebar body shared by the desktop sidebar and the mobile drawer.
 * Server Component: only the signed-in user streams in (behind Suspense).
 */
export function SidebarContent() {
  return (
    <div className="flex h-full flex-col bg-sidebar">
      <div className="shrink-0 p-3">
        <TenantSwitcher />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-4 pb-5">
        <Suspense fallback={<NavList />}>
          <NavLinks />
        </Suspense>
      </div>
      <div className="shrink-0 p-3">
        <Suspense fallback={<SidebarUserSkeleton />}>
          <CurrentUser />
        </Suspense>
      </div>
    </div>
  );
}

async function CurrentUser() {
  const user = await requireUser();
  return <SidebarUser user={user} />;
}
