import Link from "next/link";

import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatMoney, formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";

import { accountStatuses, accountTypes, type Account, type AccountStatus } from "../types";

const statusTone: Record<AccountStatus, Tone> = { active: "success", dormant: "neutral", frozen: "danger" };
const label = <T extends string>(list: readonly { value: T; label: string }[], value: T) =>
  list.find((o) => o.value === value)?.label ?? value;

const columns = [
  "Account Number",
  "Customer",
  "Account Type",
  "Currency",
  "Available Balance",
  "Ledger Balance",
  "Status",
  "Date Opened",
  "Actions",
];

/** Figma: Account Management table. Server Component — no client JS needed. */
export function AccountsTable({ accounts }: { accounts: Account[] }) {
  const cell = "py-5.5 pr-5 pl-3 text-sm leading-5 font-medium text-mid";

  return (
    <Table className="min-w-260 tracking-heading">
      <TableHeader>
        <TableRow className="border-0 hover:bg-transparent">
          {columns.map((c) => (
            <TableHead key={c} className="h-10.75 bg-muted px-3 py-2 text-sm font-medium text-mid">
              {c}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {accounts.map((a) => (
          <TableRow key={a.accountNumber} className="border-b border-[#e3e4e6] hover:bg-muted/40">
            <TableCell className={cn(cell, "tabular-nums")}>{a.accountNumber}</TableCell>
            <TableCell className={cell}>{a.customer}</TableCell>
            <TableCell className={cell}>{label(accountTypes, a.type)}</TableCell>
            <TableCell className={cell}>{a.currency}</TableCell>
            <TableCell className={cn(cell, "tabular-nums")}>{formatMoney(a.availableBalance, a.currency)}</TableCell>
            <TableCell className={cn(cell, "tabular-nums")}>{formatMoney(a.ledgerBalance, a.currency)}</TableCell>
            <TableCell className={cell}>
              <StatusBadge tone={statusTone[a.status]}>{label(accountStatuses, a.status)}</StatusBadge>
            </TableCell>
            <TableCell className={cn(cell, "whitespace-nowrap")}>{formatShortDate(a.openedAt)}</TableCell>
            <TableCell className="py-3.5 pr-5 pl-3">
              <Link
                href={`/accounts/${a.accountNumber}`}
                className="inline-flex rounded-lg p-2 text-sm leading-5 font-medium whitespace-nowrap text-danger outline-none transition-colors hover:bg-danger-lighter focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <span className="px-1">Open Account</span>
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
