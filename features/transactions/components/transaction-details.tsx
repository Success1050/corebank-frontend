import { DetailList, type DetailItem } from "@/components/shared/detail-list";
import { StatusBadge } from "@/components/shared/status-badge";
import { DrawerSection } from "@/components/shared/url-drawer";
import { cn } from "@/lib/utils";

type TransactionDetailsProps = {
  direction: "debit" | "credit";
  /** Pre-formatted, e.g. "NGN 2,500,000.00". */
  amount: string;
  typeLabel: string;
  status: "successful" | "pending" | "failed";
  sections: { title: string; items: DetailItem[] }[];
};

const statusStyle = {
  successful: { label: "Successful", className: "bg-success" },
  pending: { label: "Pending", className: "bg-warning" },
  failed: { label: "Failed", className: "bg-danger" },
};

/**
 * Body of the Figma "Transaction Details" drawer: coloured amount card
 * (red for debits, green for credits) followed by titled sections.
 * Shared by Account Management and Customer Management.
 */
export function TransactionDetails({ direction, amount, typeLabel, status, sections }: TransactionDetailsProps) {
  const isDebit = direction === "debit";
  const badge = statusStyle[status];

  return (
    <>
      <div className={cn("flex flex-col gap-4 rounded-xl px-4.5 py-4", isDebit ? "bg-danger-lighter" : "bg-success-lighter")}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm leading-5 text-mid">Transaction Amount</p>
          <StatusBadge className={cn("text-white", badge.className)}>{badge.label}</StatusBadge>
        </div>
        <p className={cn("text-[1.75rem] leading-9.5 font-medium", isDebit ? "text-danger" : "text-success")}>
          {isDebit ? "-" : "+"}
          {amount}
        </p>
        <p className="text-sm leading-5 text-mid">
          {isDebit ? "Debit" : "Credit"} - {typeLabel}
        </p>
      </div>
      {sections.map((s) => (
        <DrawerSection key={s.title} title={s.title}>
          <DetailList items={s.items} />
        </DrawerSection>
      ))}
    </>
  );
}
