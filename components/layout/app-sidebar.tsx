import { SidebarContent } from "./sidebar-content";

/** Desktop sidebar (from `lg`). Below that, the same content lives in <MobileNav>. */
export function AppSidebar() {
  return (
    <aside className="hidden w-68 shrink-0 bg-sidebar lg:block">
      <div className="sticky top-0 h-dvh">
        <SidebarContent />
      </div>
    </aside>
  );
}
