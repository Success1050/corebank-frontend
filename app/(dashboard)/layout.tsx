import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

/**
 * Authenticated app shell (Figma: Sidebar + Page Header).
 *  - `proxy.ts` redirects signed-out users before this renders (fast path).
 *  - `requireUser()` in the sidebar re-checks on the server (real check).
 */
export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh bg-background">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main className="w-full flex-1 px-4 py-5 md:px-8 md:pt-7 md:pb-8">{children}</main>
      </div>
    </div>
  );
}
