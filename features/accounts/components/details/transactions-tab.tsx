import { BookText, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DataTable, EmptyBox } from "@/components/shared/data-table";
import { MetricCard } from "@/components/shared/metric-card";
import { Pagination } from "@/components/shared/pagination";
import { StatusBadge } from "@/components/shared/status-badge";
import { UrlDrawer } from "@/components/shared/url-drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { formatMoney } from "@/lib/format";

import { TransactionDetails } from "@/features/transactions/components/transaction-details";

import { getAccountTransaction, getAccountTransactions } from "../../activity-data";
import {
  transactionChannels,
  transactionStatuses,
  transactionTypes,
  type AccountDetails,
  type AccountTransaction,
} from "../../types";
import { detailsHref, formatWat, labelOf, money, param, txnStatusTone, type SearchParams } from "./shared";
import { TransactionFilters } from "./transaction-filters";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Figma: Account Management → Transaction History tab (+ details drawer). */
export async function TransactionsTab({ account, sp }: { account: AccountDetails; sp: SearchParams }) {
  const result = await getAccountTransactions(account.accountNumber, {
    month: param(sp, "month"),
    type: param(sp, "type"),
    status: param(sp, "status"),
    direction: param(sp, "direction"),
    channel: param(sp, "channel"),
    amount: param(sp, "amount"),
    page: Number(param(sp, "page")) || 1,
  });
  if (!result) notFound();

  const m = (n: number) => money(n, account.currency);
  const href = (overrides: Record<string, string | null>) => detailsHref(account.accountNumber, sp, overrides);
  const monthOptions = result.months.map((ym) => {
    const [y, mo] = ym.split("-").map(Number);
    const last = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    return { value: ym, label: `1–${last} ${MONTHS[mo - 1]} ${y}` };
  });
  const card = "gap-5 py-3.5";
  const txnId = param(sp, "txn");

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <MetricCard className={card} icon={BookText} label="Total Credits" value={m(result.summary.totalCredits)} badge={{ text: "Posted credits" }} />
        <MetricCard className={card} icon={BookText} label="Total Debits" value={m(result.summary.totalDebits)} badge={{ text: "Posted debits" }} />
        <MetricCard className={card} icon={Lock} label="Total Transactions" value={String(result.summary.count)} badge={{ text: "All statuses" }} />
        <MetricCard className={card} icon={BookText} label="Failed Transactions" value={String(result.summary.failed)} badge={{ text: "Not posted" }} />
      </div>

      <section className="flex flex-col gap-4 rounded-xl bg-card px-4.5 pt-4 pb-4">
        <Suspense fallback={<Skeleton className="h-15 w-full" />}>
          <TransactionFilters months={monthOptions} />
        </Suspense>

        <div className="flex flex-col">
          <DataTable
            minWidth="min-w-310"
            rows={result.items}
            rowKey={(t) => t.id}
            empty={<EmptyBox title="No Transaction Found" description="No transactions match the selected filters." className="min-h-60" />}
            columns={[
              { header: "Time & Date", cell: (t) => shortStamp(t.createdAt), className: "whitespace-nowrap" },
              { header: "Transaction ID", cell: (t) => t.id, className: "whitespace-nowrap" },
              { header: "Transaction Type", cell: (t) => labelOf(transactionTypes, t.type), className: "whitespace-nowrap" },
              { header: "Narration", cell: (t) => <span className="block max-w-16 truncate" title={t.narration}>{t.narration}</span> },
              { header: "Debit", cell: (t) => (t.direction === "debit" ? formatMoney(t.amount, account.currency) : "--"), className: "tabular-nums whitespace-nowrap" },
              { header: "Credit", cell: (t) => (t.direction === "credit" ? formatMoney(t.amount, account.currency) : "--"), className: "tabular-nums whitespace-nowrap" },
              { header: "Channel", cell: (t) => labelOf(transactionChannels, t.channel) },
              { header: "Balance After", cell: (t) => formatMoney(t.balanceAfter, account.currency), className: "tabular-nums whitespace-nowrap" },
              { header: "Status", cell: (t) => <StatusBadge tone={txnStatusTone[t.status]}>{labelOf(transactionStatuses, t.status)}</StatusBadge> },
              {
                header: "Actions",
                cell: (t) => (
                  <Link
                    href={href({ txn: t.id })}
                    scroll={false}
                    className="rounded-md p-1 whitespace-nowrap text-danger outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    View Details
                  </Link>
                ),
              },
            ]}
          />
          {result.total > 0 && (
            <Pagination page={result.page} totalPages={result.totalPages} hrefFor={(p) => href({ page: p > 1 ? String(p) : null, txn: null })} />
          )}
        </div>
      </section>

      {txnId && <TransactionDrawer accountNumber={account.accountNumber} id={txnId} currency={account.currency} />}
    </div>
  );
}

async function TransactionDrawer({ accountNumber, id, currency }: { accountNumber: string; id: string; currency: string }) {
  const t = await getAccountTransaction(accountNumber, id);
  if (!t) return null;
  return (
    <UrlDrawer param="txn" title="Transaction Details" subtitle={t.id}>
      <TransactionDetailsBody t={t} currency={currency} />
    </UrlDrawer>
  );
}

function TransactionDetailsBody({ t, currency }: { t: AccountTransaction; currency: string }) {
  const m = (n: number) => money(n, currency);
  return (
    <TransactionDetails
      direction={t.direction}
      amount={m(t.amount)}
      typeLabel={labelOf(transactionTypes, t.type)}
      status={t.status}
      sections={[
        {
          title: "Posting & balances",
          items: [
            { label: "Previous Balance", value: m(t.balanceBefore) },
            { label: "Balance After Posting", value: m(t.balanceAfter) },
            { label: "Transaction Date", value: formatWat(t.createdAt) },
            { label: "Value Date", value: formatWat(t.createdAt, false) },
            { label: "Transaction Type", value: labelOf(transactionTypes, t.type) },
            { label: "Debit / Credit Indicator", value: t.direction === "debit" ? "Debit" : "Credit" },
          ],
        },
        {
          title: "Transaction context",
          items: [
            { label: "Transaction Channel", value: labelOf(transactionChannels, t.channel) },
            { label: "Beneficiary Name", value: t.beneficiaryName },
            { label: "Beneficiary Account", value: t.beneficiaryAccount },
            { label: "Beneficiary Bank", value: t.beneficiaryBank },
            { label: "Fee", value: m(t.fee) },
            { label: "Narration", value: t.narration },
          ],
        },
        {
          title: "References",
          items: [
            { label: "Posting Reference", value: t.postingRef },
            { label: "Settlement Reference", value: t.settlementRef },
            { label: "Session ID", value: <span className="break-all">{t.sessionId}</span> },
            { label: "Reversal Reference", value: t.reversalRef ?? "Not applicable" },
          ],
        },
      ]}
    />
  );
}

/** "09:41:33 | 23-Nov" in WAT. */
function shortStamp(iso: string) {
  const d = new Date(new Date(iso).getTime() + 3_600_000);
  const time = d.toISOString().slice(11, 19);
  return `${time} | ${String(d.getUTCDate()).padStart(2, "0")}-${MONTHS[d.getUTCMonth()]}`;
}
