import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/components/shared/back-link";
import { ProfileHeader } from "@/components/shared/profile-header";
import { TabNav } from "@/components/shared/tab-nav";
import { Skeleton } from "@/components/ui/skeleton";
import { AccountsTab } from "@/features/customers/components/details/accounts-tab";
import { AuditTab } from "@/features/customers/components/details/audit-tab";
import { CustomerActions } from "@/features/customers/components/details/customer-actions";
import { KycTab } from "@/features/customers/components/details/kyc-tab";
import { NotesTab } from "@/features/customers/components/details/notes-tab";
import { ProfileTab } from "@/features/customers/components/details/profile-tab";
import { RelatedTab } from "@/features/customers/components/details/related-tab";
import { RiskTab } from "@/features/customers/components/details/risk-tab";
import type { SearchParams } from "@/features/customers/components/details/shared";
import { TransactionsTab } from "@/features/customers/components/details/transactions-tab";
import {
  getCustomerAccounts,
  getCustomerCases,
  getCustomerDocuments,
  getCustomerProfile,
  getRelatedParties,
} from "@/features/customers/details-data";

export const metadata: Metadata = { title: "Customer Details" };

const tabs = [
  { value: "profile", label: "Profile" },
  { value: "kyc", label: "KYC & Documents" },
  { value: "accounts", label: "Accounts" },
  { value: "transactions", label: "Transactions" },
  { value: "related", label: "Related Parties" },
  { value: "risk", label: "Risk & Compliance" },
  { value: "notes", label: "Notes" },
  { value: "audit", label: "Audit History" },
] as const;

export default function CustomerDetailsPage({ params, searchParams }: PageProps<"/customers/[customerId]">) {
  return (
    <div className="flex flex-col gap-2.5">
      <BackLink href="/customers">Back to Customer Management</BackLink>
      <Suspense fallback={<DetailsSkeleton />}>
        {Promise.all([params, searchParams]).then(([{ customerId }, sp]) => (
          <CustomerDetailsView customerId={customerId} sp={sp} />
        ))}
      </Suspense>
    </div>
  );
}

async function CustomerDetailsView({ customerId, sp }: { customerId: string; sp: SearchParams }) {
  const profile = await getCustomerProfile(customerId);
  if (!profile) notFound();

  const requested = typeof sp.tab === "string" ? sp.tab : "profile";
  const active = tabs.some((t) => t.value === requested) ? requested : "profile";
  const fullName = [profile.lastName, profile.middleName && `${profile.middleName[0]}.`, profile.firstName].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-3">
      <ProfileHeader name={fullName} meta={[`ID: ${profile.customerNumber}`]} status={<CustomerActions />} />
      <TabNav
        label="Customer sections"
        tabs={tabs}
        active={active}
        hrefFor={(v) => (v === "profile" ? `/customers/${customerId}` : `/customers/${customerId}?tab=${v}`)}
      />
      <div className="flex flex-col gap-4">
        {active === "profile" && <ProfileTab profile={profile} />}
        {active === "kyc" && <KycTab documents={await getCustomerDocuments(customerId)} />}
        {active === "accounts" && <AccountsTab customerId={customerId} accounts={await getCustomerAccounts(customerId)} />}
        {active === "transactions" && <TransactionsTab customerId={customerId} sp={sp} />}
        {active === "related" && <RelatedTab parties={await getRelatedParties(customerId)} />}
        {active === "risk" && <RiskTab cases={await getCustomerCases(customerId)} />}
        {active === "notes" && <NotesTab customerId={customerId} sp={sp} />}
        {active === "audit" && <AuditTab customerId={customerId} sp={sp} />}
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="h-19.5 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <Skeleton className="h-45 w-full rounded-xl" />
      <Skeleton className="h-45 w-full rounded-xl" />
    </div>
  );
}
