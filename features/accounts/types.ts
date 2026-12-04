export const accountTypes = [
  { value: "personal", label: "Personal" },
  { value: "business", label: "Business" },
] as const;

export const accountStatuses = [
  { value: "active", label: "Active" },
  { value: "dormant", label: "Dormant" },
  { value: "frozen", label: "Frozen" },
] as const;

export const currencies = [
  { value: "NGN", label: "NGN" },
  { value: "USD", label: "USD" },
] as const;

export type AccountType = (typeof accountTypes)[number]["value"];
export type AccountStatus = (typeof accountStatuses)[number]["value"];
export type Currency = (typeof currencies)[number]["value"];

export type Account = {
  accountNumber: string;
  customer: string;
  type: AccountType;
  currency: Currency;
  availableBalance: number;
  ledgerBalance: number;
  status: AccountStatus;
  /** ISO date */
  openedAt: string;
};

export type AccountQuery = {
  q?: string;
  type?: AccountType;
  status?: AccountStatus;
  currency?: Currency;
  page?: number;
};

/** Everything shown on the account details page. */
export type AccountDetails = Account & {
  accountName: string;
  productName: string;
  branch: string;
  accountOfficer: string;
  customerId: string;
  customerType: string;
  phone: string;
  email: string;
  kycStatus: "verified" | "pending";
  riskRating: "low" | "medium" | "high";
  config: {
    interestRate: string;
    minimumBalance: number;
    charges: string;
    dailyLimit: string;
    monthlyLimit: number;
    withdrawalRestriction: number;
    statementFrequency: string;
    operatingInstructions: string;
  };
  activity: {
    totalCredits: number;
    totalDebits: number;
    lastTransactionAt: string;
    lastTransactionAmount: number;
    lastTransactionType: "Credit" | "Debit";
    transactionsThisMonth: number;
    averageMonthlyBalance: number;
  };
};

/* ---------------- Balance tab ---------------- */

export type AccountBalance = {
  asOf: string;
  available: number;
  ledger: number;
  hold: number;
  lien: number;
  uncleared: number;
  overdraftLimit: number;
  outstandingOverdraft: number;
  interestAccrued: number;
  interestRate: string;
  daily: { date: string; ledger: number; available: number }[];
  monthly: { month: string; average: number; days: number }[];
  interest: { period: string; amount: number; reference: string | null }[];
  adjustments: { date: string; reason: string; amount: number; reference: string }[];
};

/* ---------------- Transaction History tab ---------------- */

export const transactionTypes = [
  { value: "interbank", label: "Interbank Transfer" },
  { value: "intrabank", label: "Intrabank Transfer" },
  { value: "card", label: "Card Payment" },
  { value: "bill", label: "Bill Payment" },
  { value: "deposit", label: "Cash Deposit" },
] as const;

export const transactionStatuses = [
  { value: "successful", label: "Successful" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
] as const;

export const transactionDirections = [
  { value: "debit", label: "Debits" },
  { value: "credit", label: "Credits" },
] as const;

export const transactionChannels = [
  { value: "mobile", label: "Mobile" },
  { value: "web", label: "Web" },
  { value: "pos", label: "POS" },
  { value: "branch", label: "Branch" },
] as const;

export const amountRanges = [
  { value: "lt100k", label: "Below NGN 100,000" },
  { value: "100k-1m", label: "NGN 100,000 – 1,000,000" },
  { value: "gt1m", label: "Above NGN 1,000,000" },
] as const;

export type TransactionStatus = (typeof transactionStatuses)[number]["value"];

export type AccountTransaction = {
  id: string;
  createdAt: string;
  type: (typeof transactionTypes)[number]["value"];
  narration: string;
  direction: "debit" | "credit";
  amount: number;
  channel: (typeof transactionChannels)[number]["value"];
  balanceBefore: number;
  balanceAfter: number;
  status: TransactionStatus;
  beneficiaryName: string;
  beneficiaryAccount: string;
  beneficiaryBank: string;
  fee: number;
  postingRef: string;
  settlementRef: string;
  sessionId: string;
  reversalRef: string | null;
};

export type TransactionQuery = {
  month?: string;
  type?: string;
  status?: string;
  direction?: string;
  channel?: string;
  amount?: string;
  page?: number;
};

export type TransactionSummary = { totalCredits: number; totalDebits: number; count: number; failed: number };

/* ---------------- Holds & Liens tab ---------------- */

export type Restriction = {
  id: string;
  kind: "hold" | "lien";
  amount: number;
  reason: string;
  source: string;
  date: string;
  expiry: string;
  status: "active" | "pending-release";
  /** What authorised the restriction, e.g. "Issuer authorization CARD-261203-035". */
  authority: string;
  /** Longer explanation shown in the details modal. */
  description: string;
  /** ISO timestamp the restriction was applied. */
  appliedAt: string;
  approvals: { action: string; by: string; at: string }[];
};

export type RestrictionEvent = {
  reference: string;
  event: string;
  reason: string;
  source: string;
  approval: string;
  timestamp: string;
};

export type AccountRestrictions = {
  asOf: string;
  holds: Restriction[];
  liens: Restriction[];
  history: RestrictionEvent[];
  pendingReleases: number;
  availableAfter: number;
};
