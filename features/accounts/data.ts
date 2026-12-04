import "server-only";

import type { Paginated } from "@/types/api";

import type { Account, AccountDetails, AccountQuery } from "./types";

export const ACCOUNTS_PAGE_SIZE = 12; // matches the Figma table

/**
 * Data access for Account Management. Runs on the server only.
 *
 * TODO(backend): replace the mock below with
 *   backendFetch<Paginated<Account>>(`accounts?${new URLSearchParams(...)}`)
 */
export async function getAccounts({ q, type, status, currency, page = 1 }: AccountQuery): Promise<Paginated<Account>> {
  const term = q?.trim().toLowerCase();
  const filtered = MOCK_ACCOUNTS.filter(
    (a) =>
      (!term || a.accountNumber.includes(term) || a.customer.toLowerCase().includes(term)) &&
      (!type || a.type === type) &&
      (!status || a.status === status) &&
      (!currency || a.currency === currency),
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ACCOUNTS_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * ACCOUNTS_PAGE_SIZE;

  return {
    items: filtered.slice(start, start + ACCOUNTS_PAGE_SIZE),
    page: current,
    totalPages,
    total: filtered.length,
  };
}

/**
 * One account with everything the details page needs, or null if not found.
 * TODO(backend): replace with backendFetch<AccountDetails>(`accounts/${accountNumber}`)
 */
export async function getAccount(accountNumber: string): Promise<AccountDetails | null> {
  const account = MOCK_ACCOUNTS.find((a) => a.accountNumber === accountNumber);
  if (!account) return null;

  const slug = account.customer.toLowerCase().replace(/[^a-z]+/g, "");
  return {
    ...account,
    accountName: account.customer,
    productName: account.type === "business" ? "Business Current" : "Personal Savings",
    branch: "Head Office",
    accountOfficer: "Ali Barma",
    customerId: String(8_474_549_393 + Number(account.accountNumber.slice(-4))),
    customerType: account.type === "business" ? "Corporate" : "Individual",
    phone: "+2348132456745",
    email: `${slug}@gmail.com`,
    kycStatus: "verified",
    riskRating: "low",
    config: {
      interestRate: account.type === "business" ? "0.00% p.a." : "4.00% p.a.",
      minimumBalance: 1_000,
      charges: "No monthly maintenance fee",
      dailyLimit: "Subject to transaction limits",
      monthlyLimit: 5_000_000,
      withdrawalRestriction: 1_000_000,
      statementFrequency: "Monthly",
      operatingInstructions: "Sole signatory",
    },
    activity: {
      totalCredits: 1_280_000,
      totalDebits: 780_000,
      lastTransactionAt: "2026-11-30T08:41:00Z",
      lastTransactionAmount: 150_000,
      lastTransactionType: "Credit",
      transactionsThisMonth: 120,
      averageMonthlyBalance: 4_180_000,
    },
  };
}

/** All accounts owned by a customer (matched by name in the mock). */
export async function getAccountsByCustomer(customerName: string): Promise<Account[]> {
  // TODO(backend): backendFetch<Account[]>(`customers/${customerId}/accounts`)
  return MOCK_ACCOUNTS.filter((a) => a.customer === customerName);
}

/* ---------------- TEMPORARY mock data (192 rows = 16 pages) ---------------- */

const FIGMA_ROWS: Account[] = [
  ["43843784333", "Omowaye Gbotemi", "personal", 4_500_000, "active", "2026-11-23"],
  ["98237498234", "Chinonso Eke", "personal", 3_200_000, "active", "2026-11-24"],
  ["74823984756", "Amina Yusuf", "business", 5_750_000, "active", "2026-11-25"],
  ["29384756291", "Kofi Mensah", "business", 2_900_000, "dormant", "2026-11-26"],
  ["56473829104", "Lerato Nkosi", "personal", 6_100_000, "dormant", "2026-11-27"],
  ["12039485767", "Tunde Balogun", "business", 4_800_000, "active", "2026-11-28"],
  ["83746592018", "Zainab Bello", "personal", 3_650_000, "frozen", "2026-11-29"],
  ["67584930217", "Samuel Adeyemi", "personal", 7_200_000, "active", "2026-11-30"],
  ["49023847561", "Nneka Okafor", "personal", 5_000_000, "active", "2026-12-01"],
  ["43843784390", "Omowaye Gbotemi", "business", 12_750_000, "active", "2026-10-14"],
].map(([accountNumber, customer, type, balance, status, openedAt]) => ({
  accountNumber,
  customer,
  type,
  currency: "NGN",
  availableBalance: balance,
  ledgerBalance: balance,
  status,
  openedAt,
})) as Account[];

const NAMES = ["Ifeoma Nwachukwu", "Bola Ahmed", "Yetunde Ojo", "Musa Danjuma", "Efe Omoregie", "Chidi Obi", "Halima Sani", "Seun Oladipo"];
const STATUSES = ["active", "active", "active", "active", "dormant", "frozen"] as const;

const MOCK_ACCOUNTS: Account[] = [
  ...FIGMA_ROWS,
  ...Array.from({ length: 182 }, (_, i): Account => {
    const balance = 250_000 + ((i * 7_919) % 90) * 95_000;
    return {
      accountNumber: String(10_000_000_000 + i * 48_271_93).slice(0, 11),
      customer: NAMES[i % NAMES.length],
      type: i % 3 === 0 ? "business" : "personal",
      currency: i % 11 === 0 ? "USD" : "NGN",
      availableBalance: balance,
      ledgerBalance: balance + (i % 5 === 0 ? 15_000 : 0),
      status: STATUSES[i % STATUSES.length],
      openedAt: new Date(Date.UTC(2026, 10, 22) - i * 86_400_000).toISOString().slice(0, 10),
    };
  }),
];
