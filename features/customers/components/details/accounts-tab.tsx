import { Plus } from "lucide-react";
import Link from "next/link";

import { AccordionCard } from "@/components/shared/accordion-card";
import { DataTable, EmptyBox } from "@/components/shared/data-table";
import { rowAction } from "@/components/shared/row-actions";
import { StatusBadge } from "@/components/shared/status-badge";
import { accountStatuses, type Account } from "@/features/accounts/types";
import { formatMoney, formatShortDate } from "@/lib/format";

/** Figma: Customer Management → Accounts tab (collapsible Personal / Business sections). */
export function AccountsTab({ accounts, customerId }: { accounts: Account[]; customerId: string }) {
  const personal = accounts.filter((a) => a.type === "personal");
  const business = accounts.filter((a) => a.type === "business");
  const add = (
    <Link href={`/accounts/new?customer=${customerId}`} className={rowAction.add}>
      <Plus className="size-5" aria-hidden />
      Add Account
    </Link>
  );

  return (
    <div className="flex flex-col gap-3">
      <AccordionCard title={`Personal Accounts (${personal.length})`} action={add} defaultOpen>
        <AccountsList accounts={personal} kind="personal" />
      </AccordionCard>
      <AccordionCard title={`Business Accounts (${business.length})`}>
        <AccountsList accounts={business} kind="business" />
      </AccordionCard>
    </div>
  );
}

function AccountsList({ accounts, kind }: { accounts: Account[]; kind: "personal" | "business" }) {
  return (
    <DataTable
      minWidth="min-w-200"
      rows={accounts}
      rowKey={(a) => a.accountNumber}
      empty={<EmptyBox className="min-h-33.5" title="No Account Found" description={`All the upcoming ${kind} account will be visible in this section.`} />}
      columns={[
        { header: "Account Number", cell: (a) => a.accountNumber, className: "tabular-nums" },
        { header: "Currency", cell: (a) => a.currency },
        { header: "Available Balance", cell: (a) => formatMoney(a.availableBalance, a.currency), className: "tabular-nums whitespace-nowrap" },
        { header: "Ledger Balance", cell: (a) => formatMoney(a.ledgerBalance, a.currency), className: "tabular-nums whitespace-nowrap" },
        {
          header: "Status",
          cell: (a) => (
            <StatusBadge tone={a.status === "active" ? "success" : a.status === "frozen" ? "danger" : "neutral"}>
              {accountStatuses.find((s) => s.value === a.status)?.label}
            </StatusBadge>
          ),
        },
        { header: "Date Opened", cell: (a) => formatShortDate(a.openedAt), className: "whitespace-nowrap" },
        {
          header: "Actions",
          cell: (a) => (
            <Link href={`/accounts/${a.accountNumber}`} className={rowAction.link}>
              Open Account
            </Link>
          ),
        },
      ]}
    />
  );
}
