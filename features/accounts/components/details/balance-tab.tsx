import { BookText, Lock, Wallet } from "lucide-react";
import { notFound } from "next/navigation";

import { DataTable, TableCard } from "@/components/shared/data-table";
import { MetricCard } from "@/components/shared/metric-card";

import { getAccountBalance } from "../../activity-data";
import type { AccountDetails } from "../../types";
import { formatWat, money } from "./shared";

const card = "gap-5 py-3.5";

/** Figma: Account Management → Balance tab. */
export async function BalanceTab({ account }: { account: AccountDetails }) {
  const balance = await getAccountBalance(account.accountNumber);
  if (!balance) notFound();
  const m = (n: number) => money(n, account.currency);
  const signed = (n: number) => `${account.currency} ${n >= 0 ? "+" : "-"}${m(Math.abs(n)).split(" ")[1]}`;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base leading-7 font-medium text-deep">Balance Summary</h2>
        <p className="text-xs leading-4 text-soft">As of {formatWat(balance.asOf)}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <MetricCard className={card} icon={Wallet} label="Available Balance" value={m(balance.available)} badge={{ text: "Available for customer use", tone: "highlight" }} />
        <MetricCard className={card} icon={BookText} label="Ledger Balance" value={m(balance.ledger)} badge={{ text: "Balance from posted entries" }} />
        <MetricCard className={card} icon={Lock} label="Hold Amount" value={m(balance.hold)} badge={{ text: "Funds reserved or restricted" }} />
        <MetricCard className={card} icon={BookText} label="Lien Amount" value={m(balance.lien)} badge={{ text: "Funds subject to a lien" }} />
        <MetricCard className={card} icon={Wallet} label="Uncleared Funds" value={m(balance.uncleared)} badge={{ text: "Funds awaiting clearance" }} />
        <MetricCard className={card} icon={BookText} label="Overdraft Limit" value={m(balance.overdraftLimit)} badge={{ text: balance.overdraftLimit ? "Approved facility" : "No approved facility" }} />
        <MetricCard className={card} icon={BookText} label="Outstanding Overdraft" value={m(balance.outstandingOverdraft)} badge={{ text: "Overdraft currently used" }} />
        <MetricCard className={card} icon={BookText} label="Interest Accrued" value={m(balance.interestAccrued)} badge={{ text: "Accrued in the current period" }} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-4.5">
        <TableCard title="Daily Balance History" description="End-of-day balances · WAT">
          <DataTable
            rows={balance.daily}
            rowKey={(r) => r.date}
            columns={[
              { header: "Date", cell: (r) => formatWat(r.date, false) },
              { header: "Ledger Balance", cell: (r) => m(r.ledger), className: "tabular-nums" },
              { header: "Available Balance", cell: (r) => m(r.available), className: "tabular-nums" },
            ]}
          />
        </TableCard>
        <TableCard title="Monthly Average Balance" description="Average of daily closing ledger balances">
          <DataTable
            rows={balance.monthly}
            rowKey={(r) => r.month}
            columns={[
              { header: "Month", cell: (r) => r.month },
              { header: "Average Balance", cell: (r) => m(r.average), className: "tabular-nums" },
              { header: "Days", cell: (r) => `${r.days} days` },
            ]}
          />
        </TableCard>
        <TableCard title="Interest Calculation History" description={`Accrual at ${balance.interestRate}`}>
          <DataTable
            rows={balance.interest}
            rowKey={(r) => r.period}
            columns={[
              { header: "Period", cell: (r) => r.period },
              { header: "Interest", cell: (r) => m(r.amount), className: "tabular-nums" },
              { header: "Posting Reference", cell: (r) => r.reference ?? "Not posted" },
            ]}
          />
        </TableCard>
        <TableCard title="Balance Adjustments" description="Adjustments and related references">
          <DataTable
            rows={balance.adjustments}
            rowKey={(r) => r.reference}
            columns={[
              { header: "Date / Reason", cell: (r) => `${formatWat(r.date, false).replace(/ \d{4}$/, "")} · ${r.reason}` },
              { header: "Amount", cell: (r) => signed(r.amount), className: "tabular-nums" },
              { header: "Related Reference", cell: (r) => r.reference },
            ]}
          />
        </TableCard>
      </div>
    </div>
  );
}
