"use client";

import Link from "next/link";
import { useState } from "react";

import { SegmentedControl } from "@/components/shared/segmented-control";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import type { Transaction, TransactionStatus } from "../types";

const filters = [
  { value: "all", label: "All" },
  { value: "deposit", label: "Deposit" },
  { value: "withdraw", label: "Withdraw" },
] as const;
type Filter = (typeof filters)[number]["value"];

const statusTone: Record<TransactionStatus, Tone> = {
  Settled: "success",
  Pending: "warning",
  Failed: "danger",
  Reversed: "neutral",
};

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 2 });

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const time = d.toLocaleTimeString("en-GB", { hour12: false });
  const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).replace(/ /g, "-");
  return `${time} | ${date}`;
}

const columns = ["Time & Date", "Transaction ID", "Customer", "Account", "Type", "Channel", "Amount", "Status"];

/** Figma: "Recent Transaction" */
export function RecentTransactions({ transactions }: { transactions: Transaction[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const rows = transactions.filter(
    (t) => filter === "all" || (filter === "deposit" ? t.type === "Deposit" : t.type === "Withdrawal"),
  );

  return (
    <section aria-labelledby="recent-title" className="flex flex-col items-center gap-8 rounded-2xl bg-card p-5">
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 id="recent-title" className="text-base leading-7 font-medium text-deep">
            Recent Transactions
          </h3>
          <p className="text-sm leading-5 text-mid">See transaction trend around your system</p>
        </div>
        <SegmentedControl label="Transaction type" options={filters} value={filter} onChange={setFilter} />
      </div>

      <Table className="tracking-heading">
        <TableHeader>
          <TableRow className="border-0 hover:bg-transparent">
            {columns.map((c) => (
              <TableHead key={c} className="h-9 bg-muted px-3 py-2 text-sm font-medium text-mid uppercase">
                {c}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow className="border-0 hover:bg-transparent">
              <TableCell colSpan={columns.length} className="py-10 text-center text-sm text-mid">
                No transactions for this filter.
              </TableCell>
            </TableRow>
          ) : (
            rows.map((t) => (
              <TableRow key={t.id} className="border-0 text-sm font-medium text-mid">
                <TableCell className="py-3 pr-5 pl-3">{formatDateTime(t.createdAt)}</TableCell>
                <TableCell className="py-3 pr-5 pl-3">{t.id}</TableCell>
                <TableCell className="py-3 pr-5 pl-3">{t.customer}</TableCell>
                <TableCell className="py-3 pr-5 pl-3 tabular-nums">{t.account}</TableCell>
                <TableCell className="py-3 pr-5 pl-3">{t.type}</TableCell>
                <TableCell className="py-3 pr-5 pl-3">{t.channel}</TableCell>
                <TableCell className="py-3 pr-5 pl-3 tabular-nums">{naira.format(t.amount)}</TableCell>
                <TableCell className="py-3 pr-5 pl-3">
                  <StatusBadge tone={statusTone[t.status]}>{t.status}</StatusBadge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Link
        href="/transactions"
        className="rounded-md p-2 text-base leading-6 font-bold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        View Transaction Ledger
      </Link>
    </section>
  );
}
