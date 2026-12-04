import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/components/shared/back-link";
import { EmptyMessage } from "@/components/shared/empty-message";
import { ProfileHeader } from "@/components/shared/profile-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { TabNav } from "@/components/shared/tab-nav";
import { Skeleton } from "@/components/ui/skeleton";
import { BalanceTab } from "@/features/accounts/components/details/balance-tab";
import { HoldsTab } from "@/features/accounts/components/details/holds-tab";
import { OverviewTab } from "@/features/accounts/components/details/overview-tab";
import { accountStatusTone, labelOf, type SearchParams } from "@/features/accounts/components/details/shared";
import { TransactionsTab } from "@/features/accounts/components/details/transactions-tab";
import { getAccount } from "@/features/accounts/data";
import { accountStatuses, accountTypes } from "@/features/accounts/types";

export const metadata: Metadata = { title: "Account Details" };

const tabs = [
  { value: "overview", label: "Account Overview" },
  { value: "balance", label: "Balance" },
  { value: "transactions", label: "Transaction History" },
  { value: "holds", label: "Holds & Liens" },
  { value: "statements", label: "Statements" },
  { value: "status-history", label: "Status History" },
] as const;

export default function AccountDetailsPage({ params, searchParams }: PageProps<"/accounts/[accountNumber]">) {
  return (
    <div className="flex flex-col gap-2.5">
      <BackLink href="/accounts">Back to Account Management</BackLink>
      <Suspense fallback={<DetailsSkeleton />}>
        {Promise.all([params, searchParams]).then(([{ accountNumber }, sp]) => (
          <AccountDetailsView accountNumber={accountNumber} sp={sp} />
        ))}
      </Suspense>
    </div>
  );
}

async function AccountDetailsView({ accountNumber, sp }: { accountNumber: string; sp: SearchParams }) {
  const account = await getAccount(accountNumber);
  if (!account) notFound();

  const requested = typeof sp.tab === "string" ? sp.tab : "overview";
  const active = tabs.some((t) => t.value === requested) ? requested : "overview";
  const status = <StatusBadge tone={accountStatusTone[account.status]}>{labelOf(accountStatuses, account.status)}</StatusBadge>;

  return (
    <div className="flex flex-col gap-3">
      <ProfileHeader
        name={account.accountName}
        meta={[account.accountNumber, `${labelOf(accountTypes, account.type)} Account`, account.currency]}
        status={status}
      />
      <TabNav
        label="Account sections"
        tabs={tabs}
        active={active}
        hrefFor={(v) => (v === "overview" ? `/accounts/${accountNumber}` : `/accounts/${accountNumber}?tab=${v}`)}
      />
      <div className="flex flex-col gap-5">
        {active === "overview" && <OverviewTab account={account} status={status} />}
        {active === "balance" && <BalanceTab account={account} />}
        {active === "transactions" && <TransactionsTab account={account} sp={sp} />}
        {active === "holds" && <HoldsTab account={account} sp={sp} />}
        {(active === "statements" || active === "status-history") && (
          <section className="flex min-h-80 rounded-xl bg-card">
            <EmptyMessage
              title={`${tabs.find((t) => t.value === active)?.label} coming soon`}
              description="This section will be available once its design and backend endpoint are ready."
            />
          </section>
        )}
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="h-21.5 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-36.5 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Skeleton className="h-82 rounded-xl" />
        <Skeleton className="h-82 rounded-xl" />
      </div>
    </div>
  );
}
