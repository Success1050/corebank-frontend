/**
 * TEMPORARY mock data mirroring the Figma dashboard.
 * Replace each export with a backend call (via lib/server/backend.ts) once the
 * endpoints exist — the components only depend on the types.
 */
import {
  ArrowLeftRight,
  ArrowRightLeft,
  Banknote,
  FileText,
  HandHelping,
  Package,
  Send,
  Users,
} from "lucide-react";

import type { BreakdownItem } from "@/components/shared/breakdown-card";
import type { MetricCardProps } from "@/components/shared/metric-card";

import type { ActivityPoint, ActivityRange, Transaction } from "./types";

export const realtimeMetrics: MetricCardProps[] = [
  { icon: Users, label: "Total Customers", value: "100,300", badge: { text: "5% Today", tone: "success", trend: "up" } },
  { icon: Package, label: "Total Accounts", value: "420,000", badge: { text: "96.4% active rate", tone: "success", trend: "up" } },
  { icon: Banknote, label: "Total Deposit", value: "₦130.89 B", badge: { text: "Across 2,200 accounts" } },
  { icon: ArrowLeftRight, label: "Daily Volume (Transactions)", value: "₦10.32 M", badge: { text: "10%", tone: "success", trend: "up" } },
  { icon: Send, label: "Total Withdrawal", value: "₦10.34 B", badge: { text: "37.6% of deposits", tone: "information" } },
  { icon: ArrowLeftRight, label: "Total Transactions", value: "220,450", badge: { text: "₦114.18M processed", tone: "success", trend: "up" } },
  { icon: ArrowRightLeft, label: "Total Transaction Volume", value: "₦10.3 B", badge: { text: "5% Today", tone: "success", trend: "up" } },
  { icon: Banknote, label: "Pending Transaction", value: "232/2939", badge: { text: "0.25% failure rate", tone: "warning", trend: "down" } },
  { icon: Banknote, label: "Failed Transaction", value: "1232", badge: { text: "10%", tone: "success", trend: "up" } },
  { icon: HandHelping, label: "Loan Portfolio", value: "₦410.34 M", badge: { text: "37.6% of deposits", tone: "information" } },
  { icon: ArrowLeftRight, label: "Reconciliation", value: "98.8%", badge: { text: "12 breaks outstanding", tone: "warning" } },
  { icon: FileText, label: "Compliance Alerts", value: "24", badge: { text: "5 require attention", tone: "danger" } },
];

export const depositSummary = {
  total: "₦84.29B",
  items: [
    { label: "NIP / Transfers", amount: "₦46.82B", percent: 55.5 },
    { label: "Cash deposits", amount: "₦18.94B", percent: 22.5 },
    { label: "Card settlements", amount: "₦11.37B", percent: 13.5 },
    { label: "Other channels", amount: "₦7.16B", percent: 8.5 },
  ] satisfies BreakdownItem[],
};

export const withdrawalSummary = {
  total: "₦31.72B",
  items: [
    { label: "Transfers", amount: "₦15.67B", percent: 49.4 },
    { label: "Card/POS", amount: "₦8.47B", percent: 26.7 },
    { label: "ATM", amount: "₦4.28B", percent: 13.5 },
    { label: "Cash/Branch", amount: "₦3.30B", percent: 10.4 },
  ] satisfies BreakdownItem[],
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const transactionActivity: Record<ActivityRange, ActivityPoint[]> = {
  year: months.map((label) => ({
    label,
    deposit: label === "Feb" ? 6_800 : 7_900,
    withdraw: label === "Jul" || label === "Nov" ? 21_500 : label === "Jun" ? 3_600 : label === "Feb" ? 11_700 : 11_000,
    loan: label === "Jun" ? 4_400 : 1_100,
  })),
  month: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"].map((label, i) => ({
    label,
    deposit: [1_900, 2_150, 1_780, 2_300][i],
    withdraw: [2_700, 3_100, 2_500, 3_400][i],
    loan: [260, 310, 240, 330][i],
  })),
  week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({
    label,
    deposit: [310, 280, 340, 360, 420, 190, 140][i],
    withdraw: [420, 390, 450, 470, 560, 260, 180][i],
    loan: [40, 35, 50, 45, 60, 20, 15][i],
  })),
};

const customers = [
  "Kemi Adebisi",
  "Liam O'Connor",
  "Sofia Martinez",
  "Rajesh Kumar",
  "Amina El-Sayed",
  "Takeshi Nakamura",
  "Elena Petrova",
  "Mateo Silva",
];
const types = ["Deposit", "Withdrawal", "Transfer", "Payment", "Refund", "Chargeback", "Fee", "Interest"] as const;
const amounts = [4_500_000, 3_250_000, 5_750_000, 2_100_000, 6_400_000, 3_900_000, 7_200_000, 1_850_000];
const dates = [
  "2026-11-23T09:41:33",
  "2026-11-24T10:15:47",
  "2026-11-25T11:02:18",
  "2026-11-26T14:30:05",
  "2026-11-27T16:45:59",
  "2026-11-27T16:45:59",
  "2026-11-27T16:45:59",
  "2026-11-27T16:45:59",
];

export const recentTransactions: Transaction[] = customers.map((customer, i) => ({
  id: `TXN-250917-1928${41 + i}`,
  createdAt: dates[i],
  customer,
  account: "0023948102",
  type: types[i],
  channel: "NIP",
  amount: amounts[i],
  status: "Settled",
}));
