import Link from "next/link";

import { DataTable, EmptyBox } from "@/components/shared/data-table";
import { Pagination } from "@/components/shared/pagination";
import { rowAction } from "@/components/shared/row-actions";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { UrlFilter } from "@/components/shared/toolbar";
import { UrlDrawer } from "@/components/shared/url-drawer";
import { transactionChannels, transactionDirections, transactionStatuses, transactionTypes } from "@/features/accounts/types";
import { TransactionDetails } from "@/features/transactions/components/transaction-details";
import { formatMoney } from "@/lib/format";

import { getCustomerTransactions } from "../../details-data";
import { customerHref, formatWat, money, param, stamp, type SearchParams } from "./shared";

const PAGE_SIZE = 9; // matches the Figma table
const label = (list: readonly { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v;
const tone = { successful: "success", pending: "warning", failed: "danger" } as const;

/** Figma: Customer Management → Transactions tab (+ details drawer). */
export async function TransactionsTab({ customerId, sp }: { customerId: string; sp: SearchParams }) {
  const all = await getCustomerTransactions(customerId, { q: param(sp, "q"), direction: param(sp, "direction") });
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(param(sp, "page")) || 1), totalPages);
  const rows = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const selected = all.find((t) => t.id === param(sp, "txn"));
  const filtered = Boolean(param(sp, "q") || param(sp, "direction"));

  return (
    <section className="flex flex-col gap-4 rounded-xl bg-card px-4.5 pt-4 pb-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base leading-7 font-medium text-deep">Transactions</h2>
        <div className="flex flex-wrap items-center gap-4">
          <SearchInput placeholder="Search" className="w-full sm:w-90" />
          <UrlFilter param="direction" label="Filter" options={transactionDirections} />
        </div>
      </div>

      <div className="flex flex-col">
        <DataTable
          minWidth="min-w-310"
          rows={rows}
          rowKey={(t) => t.id}
          empty={
            <EmptyBox
              className="min-h-60"
              title="No Transaction Found"
              description={filtered ? "No transactions match your search or filter." : "Transactions on this customer's accounts will appear here."}
            />
          }
          columns={[
            { header: "TIME & DATE", cell: (t) => stamp(t.createdAt), className: "whitespace-nowrap" },
            { header: "TRANSACTION ID", cell: (t) => t.id, className: "whitespace-nowrap" },
            { header: "ACCOUNT", cell: (t) => t.accountNumber, className: "tabular-nums" },
            { header: "DIRECTION", cell: (t) => (t.direction === "debit" ? "Debit" : "Credit") },
            { header: "CHANNEL", cell: (t) => label(transactionChannels, t.channel) },
            { header: "TYPE", cell: (t) => label(transactionTypes, t.type), className: "whitespace-nowrap" },
            { header: "AMOUNT", cell: (t) => formatMoney(t.amount), className: "tabular-nums whitespace-nowrap" },
            { header: "STATUS", cell: (t) => <StatusBadge tone={tone[t.status]}>{label(transactionStatuses, t.status)}</StatusBadge> },
            {
              header: "Action",
              cell: (t) => (
                <Link href={customerHref(customerId, sp, { txn: t.id })} scroll={false} className={rowAction.link}>
                  View Details
                </Link>
              ),
            },
          ]}
        />
        {all.length > 0 && (
          <Pagination page={page} totalPages={totalPages} hrefFor={(p) => customerHref(customerId, sp, { page: p > 1 ? String(p) : null, txn: null })} />
        )}
      </div>

      {selected && (
        <UrlDrawer param="txn" title="Transaction Details" subtitle={selected.id}>
          <TransactionDetails
            direction={selected.direction}
            amount={money(selected.amount)}
            typeLabel={label(transactionTypes, selected.type)}
            status={selected.status}
            sections={[
              {
                title: "Posting & balances",
                items: [
                  { label: "Previous Balance", value: money(selected.balanceBefore) },
                  { label: "Balance After Posting", value: money(selected.balanceAfter) },
                  { label: "Transaction Date", value: formatWat(selected.createdAt) },
                  { label: "Value Date", value: formatWat(selected.createdAt, false) },
                  { label: "Transaction Type", value: label(transactionTypes, selected.type) },
                  { label: "Debit / Credit Indicator", value: selected.direction === "debit" ? "Debit" : "Credit" },
                ],
              },
              {
                title: "Transaction context",
                items: [
                  { label: "Transaction Channel", value: label(transactionChannels, selected.channel) },
                  { label: "Counterparty", value: selected.beneficiaryName },
                  { label: "Fee", value: selected.fee ? money(selected.fee) : "Not applicable" },
                  { label: "Narration", value: selected.narration },
                ],
              },
              {
                title: "References",
                items: [
                  { label: "Posting Reference", value: selected.postingRef },
                  { label: "Settlement Reference", value: selected.settlementRef },
                  { label: "Session ID", value: <span className="break-all">{selected.sessionId}</span> },
                  { label: "Reversal Reference", value: selected.reversalRef ?? "Not applicable" },
                ],
              },
            ]}
          />
        </UrlDrawer>
      )}
    </section>
  );
}
