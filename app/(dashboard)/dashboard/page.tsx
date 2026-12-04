import type { Metadata } from "next";

import { BreakdownCard } from "@/components/shared/breakdown-card";
import { MetricCard } from "@/components/shared/metric-card";
import { SectionLabel } from "@/components/shared/section-label";
import { RecentTransactions } from "@/features/dashboard/components/recent-transactions";
import { TransactionActivityChart } from "@/features/dashboard/components/transaction-activity-chart";
import {
  depositSummary,
  realtimeMetrics,
  recentTransactions,
  transactionActivity,
  withdrawalSummary,
} from "@/features/dashboard/mock-data";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-5 lg:gap-7.5">
      <section className="flex flex-col gap-4" aria-label="Real-time operation">
        <SectionLabel>Real-time Operation</SectionLabel>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 2xl:grid-cols-4">
          {realtimeMetrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:gap-5 xl:grid-cols-2">
        <BreakdownCard
          title="Deposit Summary"
          total={depositSummary.total}
          caption="of deposits"
          items={depositSummary.items}
          tone="feature"
        />
        <BreakdownCard
          title="Withdrawal Summary"
          total={withdrawalSummary.total}
          caption="of withdrawals"
          items={withdrawalSummary.items}
          tone="neutral"
        />
      </div>

      <TransactionActivityChart data={transactionActivity} />
      <RecentTransactions transactions={recentTransactions} />
    </div>
  );
}
