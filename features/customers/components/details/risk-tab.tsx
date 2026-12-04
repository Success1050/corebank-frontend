import { Plus } from "lucide-react";

import { ComingSoonButton } from "@/components/shared/coming-soon-button";
import { DataTable, EmptyBox } from "@/components/shared/data-table";
import { rowAction } from "@/components/shared/row-actions";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { formatShortDate } from "@/lib/format";

import type { CustomerCase } from "../../details-types";

const statusStyle: Record<CustomerCase["status"], { label: string; tone: Tone }> = {
  "under-review": { label: "Under Review", tone: "information" },
  resolved: { label: "Resolved", tone: "success" },
  open: { label: "Open", tone: "warning" },
};

/** Figma: Customer Management → Risk & Compliance tab (Customer Cases). */
export function RiskTab({ cases }: { cases: CustomerCase[] }) {
  return (
    <section className="flex flex-col gap-4 rounded-xl bg-card px-4.5 py-4">
      <header className="flex items-center justify-between gap-3">
        <h2 className="text-sm leading-5 font-medium text-deep">Customer Cases</h2>
        <ComingSoonButton feature="Creating a case" className={rowAction.add}>
          <Plus className="size-5" aria-hidden />
          Create Case
        </ComingSoonButton>
      </header>
      <DataTable
        minWidth="min-w-250"
        rows={cases}
        rowKey={(c) => c.id}
        empty={<EmptyBox className="min-h-33.5" title="No Case Found" description="Risk and compliance cases raised on this customer will appear here." />}
        columns={[
          { header: "Case ID", cell: (c) => c.id },
          { header: "Alert Type", cell: (c) => c.alertType },
          { header: "Severity", cell: (c) => c.severity },
          { header: "Date Raised", cell: (c) => formatShortDate(c.raisedAt), className: "whitespace-nowrap" },
          { header: "Assigned Officer", cell: (c) => c.officer },
          { header: "Status", cell: (c) => <StatusBadge tone={statusStyle[c.status].tone}>{statusStyle[c.status].label}</StatusBadge> },
          {
            header: "Actions",
            className: "py-3",
            cell: () => (
              <div className="flex items-center gap-3.5">
                <ComingSoonButton feature="Case details" className={rowAction.view}>View Case</ComingSoonButton>
                <ComingSoonButton feature="Assigning cases" className={rowAction.edit}>Assign Case</ComingSoonButton>
                <ComingSoonButton feature="Removing cases" className={rowAction.remove}>Remove</ComingSoonButton>
              </div>
            ),
          },
        ]}
      />
    </section>
  );
}
