import "server-only";

import type { Paginated } from "@/types/api";

import { getAccount } from "./data";
import {
  transactionChannels,
  transactionTypes,
  type AccountBalance,
  type AccountRestrictions,
  type AccountTransaction,
  type TransactionQuery,
  type TransactionSummary,
} from "./types";

/**
 * Balance, transactions and restrictions for one account. Server-only.
 * TODO(backend): replace each mock with backendFetch(`accounts/${accountNumber}/...`).
 */

export const TRANSACTIONS_PAGE_SIZE = 7; // matches the Figma table

export async function getAccountBalance(accountNumber: string): Promise<AccountBalance | null> {
  const account = await getAccount(accountNumber);
  if (!account) return null;
  const restrictions = await getAccountRestrictions(accountNumber);
  const hold = sum(restrictions?.holds ?? []);
  const lien = sum(restrictions?.liens ?? []);

  return {
    asOf: "2026-12-02T09:32:00Z",
    // Same figure as the Overview tab; the backend's available balance already nets off holds/liens.
    available: account.availableBalance,
    ledger: account.ledgerBalance,
    hold,
    lien,
    uncleared: 0,
    overdraftLimit: 0,
    outstandingOverdraft: 0,
    interestAccrued: account.type === "personal" ? 986.3 : 0,
    interestRate: account.type === "personal" ? "4.00% p.a." : "0.00% p.a.",
    daily: [
      { date: "2026-11-30", ledger: account.ledgerBalance, available: account.availableBalance },
      { date: "2026-11-29", ledger: account.ledgerBalance - 150_000, available: account.availableBalance - 150_000 },
      { date: "2026-11-28", ledger: account.ledgerBalance - 87_500, available: account.availableBalance - 87_500 },
    ],
    monthly: [
      { month: "November 2026", average: account.ledgerBalance, days: 30 },
      { month: "October 2026", average: account.ledgerBalance - 150_000, days: 31 },
      { month: "September 2026", average: account.ledgerBalance - 87_500, days: 30 },
    ],
    interest: [
      { period: "1–2 Dec 2026", amount: 986.3, reference: null },
      { period: "Nov 2026", amount: 13_742.47, reference: "INT-202611-00438" },
    ],
    adjustments: [
      { date: "2026-11-27", reason: "Fee correction", amount: 500, reference: "ADJ-20261127-006" },
      { date: "2026-11-18", reason: "Fee correction", amount: 250, reference: "ADJ-20261118-004" },
    ],
  };
}

export async function getAccountTransactions(
  accountNumber: string,
  query: TransactionQuery,
): Promise<(Paginated<AccountTransaction> & { summary: TransactionSummary; months: string[] }) | null> {
  const account = await getAccount(accountNumber);
  if (!account) return null;
  const all = mockTransactions(accountNumber, account.ledgerBalance);

  const filtered = all.filter(
    (t) =>
      (!query.month || t.createdAt.startsWith(query.month)) &&
      (!query.type || t.type === query.type) &&
      (!query.status || t.status === query.status) &&
      (!query.direction || t.direction === query.direction) &&
      (!query.channel || t.channel === query.channel) &&
      inAmountRange(t.amount, query.amount),
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / TRANSACTIONS_PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page ?? 1), totalPages);
  const ok = filtered.filter((t) => t.status === "successful");

  return {
    items: filtered.slice((page - 1) * TRANSACTIONS_PAGE_SIZE, page * TRANSACTIONS_PAGE_SIZE),
    page,
    totalPages,
    total: filtered.length,
    summary: {
      totalCredits: sum(ok.filter((t) => t.direction === "credit")),
      totalDebits: sum(ok.filter((t) => t.direction === "debit")),
      count: filtered.length,
      failed: filtered.filter((t) => t.status === "failed").length,
    },
    months: [...new Set(all.map((t) => t.createdAt.slice(0, 7)))],
  };
}

export async function getAccountTransaction(accountNumber: string, id: string) {
  const account = await getAccount(accountNumber);
  if (!account) return null;
  return mockTransactions(accountNumber, account.ledgerBalance).find((t) => t.id === id) ?? null;
}

/** Every transaction across the given accounts, newest first, tagged with its account. */
export async function getTransactionsForAccounts(accountNumbers: string[]) {
  const lists = await Promise.all(
    accountNumbers.map(async (n) => {
      const account = await getAccount(n);
      return account ? mockTransactions(n, account.ledgerBalance).map((t) => ({ ...t, accountNumber: n })) : [];
    }),
  );
  return lists.flat().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getAccountRestrictions(accountNumber: string): Promise<AccountRestrictions | null> {
  const account = await getAccount(accountNumber);
  if (!account) return null;

  // Only the first Figma account has restrictions, so other accounts show the empty state.
  if (accountNumber !== "43843784333") {
    return { asOf: "2026-12-03T09:32:00Z", holds: [], liens: [], history: [], pendingReleases: 0, availableAfter: account.availableBalance };
  }

  const holds = [
    {
      id: "HLD-261203-014", kind: "hold", amount: 50_000, reason: "Card pre-authorization", source: "Card Operations", date: "2026-12-03", expiry: "2026-12-10", status: "active",
      authority: "Issuer authorization CARD-261203-035", description: "Merchant authorization pending settlement", appliedAt: "2026-12-03T07:12:00Z",
      approvals: [{ action: "Applied", by: "Card Operations", at: "2026-12-03T07:12:00Z" }, { action: "Approved", by: "K. Musa", at: "2026-12-03T07:14:00Z" }],
    },
    {
      id: "HLD-261203-008", kind: "hold", amount: 20_000, reason: "Payment reservation", source: "Payments", date: "2026-12-03", expiry: "2026-12-05", status: "pending-release",
      authority: "Payment instruction PAY-261203-112", description: "Funds reserved for a scheduled transfer", appliedAt: "2026-12-03T06:30:00Z",
      approvals: [
        { action: "Applied", by: "Payments", at: "2026-12-03T06:30:00Z" },
        { action: "Approved", by: "B. Bello", at: "2026-12-03T06:35:00Z" },
        { action: "Release requested", by: "Operations approver", at: "2026-12-03T07:41:00Z" },
      ],
    },
  ] satisfies AccountRestrictions["holds"];
  const liens = [
    {
      id: "LEN-261203-003", kind: "lien", amount: 50_000, reason: "Loan collateral", source: "Credit Operations", date: "2026-12-03", expiry: "2026-12-10", status: "active",
      authority: "Loan agreement LN-2026-00418", description: "Collateral against an active personal loan", appliedAt: "2026-12-03T08:02:00Z",
      approvals: [{ action: "Applied", by: "Credit Operations", at: "2026-12-03T08:02:00Z" }, { action: "Approved", by: "A. Okoro", at: "2026-12-03T08:20:00Z" }],
    },
  ] satisfies AccountRestrictions["liens"];

  return {
    asOf: "2026-12-03T09:32:00Z",
    holds,
    liens,
    history: [
      { reference: "HLD-261203-014", event: "Hold placed", reason: "Card pre-authorization", source: "Card Operations", approval: "Approved · B. Bello", timestamp: "2026-12-03T07:57:00Z" },
      { reference: "HLD-261203-008", event: "Release requested", reason: "Payment reservation", source: "Payments", approval: "Pending · Operations approver", timestamp: "2026-12-03T07:41:00Z" },
    ],
    pendingReleases: [...holds, ...liens].filter((r) => r.status === "pending-release").length,
    availableAfter: account.availableBalance - sum(holds) - sum(liens),
  };
}

/* ------------------------------ helpers ------------------------------ */

const sum = (rows: { amount: number }[]) => rows.reduce((s, r) => s + r.amount, 0);

function inAmountRange(amount: number, range?: string) {
  if (range === "lt100k") return amount < 100_000;
  if (range === "100k-1m") return amount >= 100_000 && amount <= 1_000_000;
  if (range === "gt1m") return amount > 1_000_000;
  return true;
}

const NARRATIONS = ["November savings", "Rent payment", "School fees", "Salary credit", "Groceries", "Electricity bill"];
const NAMES = ["Chinonso Eke", "Amina Yusuf", "Kofi Mensah", "Zainab Bello", "Tunde Balogun"];
const BANKS = ["GTBank", "Access Bank", "Zenith Bank", "First Bank", "UBA"];

function mockTransactions(accountNumber: string, closingBalance: number): AccountTransaction[] {
  const seed = Number(accountNumber.slice(-3));
  let balance = closingBalance;
  return Array.from({ length: 60 }, (_, i) => {
    const direction = (i + seed) % 3 === 0 ? "credit" : "debit";
    const amount = [1_500_000, 250_000, 75_000, 1_200_000, 40_000, 600_000][(i + seed) % 6];
    const status = i % 13 === 3 ? "failed" : i % 17 === 5 ? "pending" : "successful";
    const balanceAfter = balance;
    const balanceBefore = status === "successful" ? (direction === "debit" ? balance + amount : balance - amount) : balance;
    balance = balanceBefore;
    const created = new Date(Date.UTC(2026, 10, 30, 8, 41, 33) - i * 36 * 3_600_000);
    const stamp = created.toISOString().slice(2, 10).replace(/-/g, "");
    return {
      id: `TXN-${stamp}-${accountNumber.slice(-3)}${String(i).padStart(2, "0")}`,
      createdAt: created.toISOString(),
      type: transactionTypes[(i + seed) % transactionTypes.length].value,
      narration: NARRATIONS[i % NARRATIONS.length],
      direction,
      amount,
      channel: transactionChannels[(i * 7 + seed) % transactionChannels.length].value,
      balanceBefore,
      balanceAfter,
      status,
      beneficiaryName: NAMES[i % NAMES.length],
      beneficiaryAccount: String(3_553_435_345 + i * 101),
      beneficiaryBank: BANKS[i % BANKS.length],
      fee: direction === "debit" ? 50 : 0,
      postingRef: `PST-${stamp}-${1841 + i}`,
      settlementRef: `STL-${stamp}-0${8921 + i}`,
      sessionId: `NIP|${stamp}|00${1928 + i}|${amount}`,
      reversalRef: null,
    } satisfies AccountTransaction;
  });
}
