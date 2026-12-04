import type { Metadata } from "next";

import { SectionPanel, SectionPanelEmpty } from "@/components/shared/section-panel";
import { StatCard, type StatCardProps } from "@/components/shared/stat-card";

export const metadata: Metadata = { title: "Welcome" };

// TODO: replace with live data from the backend once the endpoints exist.
const stats: StatCardProps[] = [
  { title: "Transaction Uptime", description: "Core banking system is active", value: 0 },
  { title: "Case Resolution", description: "10 Cases have been resolved", value: 0 },
  { title: "DB Uptime Performance", description: "DB is up and running", value: 0 },
  { title: "EOD Runtime Average", description: "EOD is critically low, Need attention", value: 0 },
];

export default function WelcomePage() {
  return (
    <div className="flex flex-col gap-5 lg:gap-7.5">
      <section aria-label="System health" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 2xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-7.5">
        <SectionPanel title="Quick Link" href="/quick-links" className="min-h-80 xl:h-147">
          <SectionPanelEmpty
            title="No Quick Link Yet"
            description="All the upcoming most use feature will be visible in this section."
          />
        </SectionPanel>
        <SectionPanel title="Notifications" href="/notifications" className="min-h-80 xl:h-147">
          <SectionPanelEmpty
            title="No Notification Yet"
            description="All the upcoming notification will be visible in this section."
          />
        </SectionPanel>
        <SectionPanel title="Recent Activities" href="/activities" className="min-h-80 xl:h-147">
          <SectionPanelEmpty
            title="No Activity Recently"
            description="All the upcoming activity will be visible in this section."
          />
        </SectionPanel>
      </div>
    </div>
  );
}
