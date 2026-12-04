import { BookText, ChevronRight, Wallet } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { DetailCard } from "@/components/shared/detail-card";
import { MetricCard } from "@/components/shared/metric-card";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { formatAmountWithCode, formatLongDate } from "@/lib/format";

import type { AccountDetails } from "../../types";

const currencyNames: Record<string, string> = { NGN: "Nigeria Naira", USD: "US Dollar" };

/** Figma: Account Management → Account Overview tab. */
export function OverviewTab({ account, status }: { account: AccountDetails; status: ReactNode }) {
  const money = (n: number) => formatAmountWithCode(n, account.currency);
  const month = "November 2026";

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <MetricCard className="gap-5 py-3.5" icon={Wallet} label="Available Balance" value={money(account.availableBalance)} badge={{ text: "Available for customer use", tone: "highlight" }} />
        <MetricCard className="gap-5 py-3.5" icon={BookText} label="Ledger Balance" value={money(account.ledgerBalance)} badge={{ text: "Balance from posted entries" }} />
        <MetricCard className="gap-5 py-3.5" icon={BookText} label="Total Credits" value={money(account.activity.totalCredits)} badge={{ text: `Posted in ${month}` }} />
        <MetricCard className="gap-5 py-3.5" icon={BookText} label="Total Debits" value={money(account.activity.totalDebits)} badge={{ text: `Posted in ${month}` }} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-5">
        <DetailCard
          title="Account Information"
          columns={3}
          items={[
            { label: "Account Number", value: account.accountNumber },
            { label: "Account Name", value: account.accountName },
            { label: "Account Type", value: account.type === "business" ? "Current" : "Savings" },
            { label: "Product Name", value: account.productName },
            { label: "Currency", value: `${account.currency} - ${currencyNames[account.currency] ?? account.currency}` },
            { label: "Account Status", value: status },
            { label: "Date Opened", value: formatLongDate(account.openedAt) },
            { label: "Branch", value: account.branch },
            { label: "Account Officer", value: account.accountOfficer },
            { label: "Customer ID", value: account.customerId },
          ]}
        />
        <DetailCard
          title="Customer Information"
          action={
            <Link
              href={`/customers/${account.customerId}`}
              className="inline-flex items-center gap-1 rounded-md text-sm leading-5 font-medium whitespace-nowrap text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              View Customer Profile
              <ChevronRight className="size-5" aria-hidden />
            </Link>
          }
          items={[
            { label: "Customer Name", value: account.accountName },
            { label: "Customer Type", value: account.customerType },
            { label: "Customer ID", value: account.customerId },
            { label: "Phone Number", value: account.phone },
            { label: "Email Address", value: account.email },
            {
              label: "KYC Status",
              value: <StatusBadge tone={account.kycStatus === "verified" ? "success" : "warning"}>{account.kycStatus === "verified" ? "Verified" : "Pending"}</StatusBadge>,
            },
            {
              label: "Customer Risk Rating",
              value: (
                <StatusBadge tone={{ low: "success", medium: "warning", high: "danger" }[account.riskRating] as Tone}>
                  {account.riskRating[0].toUpperCase() + account.riskRating.slice(1)}
                </StatusBadge>
              ),
            },
          ]}
        />
        <DetailCard
          title="Account Configuration"
          items={[
            { label: "Interest Rate", value: account.config.interestRate },
            { label: "Minimum Balance", value: money(account.config.minimumBalance) },
            { label: "Account Charges", value: account.config.charges },
            { label: "Daily Transaction Limit", value: account.config.dailyLimit },
            { label: "Monthly Transaction Limit", value: money(account.config.monthlyLimit) },
            { label: "Withdrawal Restrictions", value: money(account.config.withdrawalRestriction) },
            { label: "Statement Frequency", value: account.config.statementFrequency },
            { label: "Account Operating Instructions", value: account.config.operatingInstructions },
          ]}
        />
        <DetailCard
          title="Account Activity Summary"
          items={[
            { label: "Total Credits", value: money(account.activity.totalCredits) },
            { label: "Total Debits", value: money(account.activity.totalDebits) },
            { label: "Last Transaction Date", value: `${formatLongDate(account.activity.lastTransactionAt)}, 09:41 WAT` },
            {
              label: "Last Transaction Amount",
              value: `${money(account.activity.lastTransactionAmount)} - ${account.activity.lastTransactionType}`,
            },
            { label: "Transactions This Month", value: `${account.activity.transactionsThisMonth} in ${month}` },
            { label: "Average Monthly Balance", value: money(account.activity.averageMonthlyBalance) },
          ]}
        />
      </div>
    </>
  );
}
