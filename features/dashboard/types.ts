export type ActivityRange = "week" | "month" | "year";

export type ActivityPoint = {
  label: string;
  deposit: number;
  withdraw: number;
  loan: number;
};

export type TransactionType =
  | "Deposit"
  | "Withdrawal"
  | "Transfer"
  | "Payment"
  | "Refund"
  | "Chargeback"
  | "Fee"
  | "Interest";

export type TransactionStatus = "Settled" | "Pending" | "Failed" | "Reversed";

export type Transaction = {
  id: string;
  /** ISO date-time */
  createdAt: string;
  customer: string;
  account: string;
  type: TransactionType;
  channel: string;
  /** Amount in kobo-free naira (major units) */
  amount: number;
  status: TransactionStatus;
};
