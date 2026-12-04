import { Plus } from "lucide-react";

import { AccordionCard } from "@/components/shared/accordion-card";
import { ComingSoonButton } from "@/components/shared/coming-soon-button";
import { DataTable, EmptyBox } from "@/components/shared/data-table";
import { rowAction } from "@/components/shared/row-actions";
import { StatusBadge } from "@/components/shared/status-badge";

import type { RelatedParty } from "../../details-types";

/** Figma: Customer Management → Related Parties tab (Individuals / Business). */
export function RelatedTab({ parties }: { parties: RelatedParty[] }) {
  const individuals = parties.filter((p) => p.group === "individual");
  const businesses = parties.filter((p) => p.group === "business");

  return (
    <div className="flex flex-col gap-3">
      <AccordionCard
        title={`Individuals (${individuals.length})`}
        defaultOpen
        action={
          <ComingSoonButton feature="Adding a related party" className={rowAction.add}>
            <Plus className="size-5" aria-hidden />
            Add Related Party
          </ComingSoonButton>
        }
      >
        <PartiesTable parties={individuals} />
      </AccordionCard>
      <AccordionCard title={`Business (${businesses.length})`}>
        <PartiesTable parties={businesses} />
      </AccordionCard>
    </div>
  );
}

function PartiesTable({ parties }: { parties: RelatedParty[] }) {
  return (
    <DataTable
      minWidth="min-w-250"
      rows={parties}
      rowKey={(p) => p.id}
      empty={<EmptyBox className="min-h-33.5" title="No Related Parties Found" description="No related parties have been linked to this customer" />}
      columns={[
        { header: "Name", cell: (p) => p.name },
        { header: "Party Type", cell: (p) => p.partyType },
        { header: "Relationship", cell: (p) => p.relationship },
        { header: "Ownership", cell: (p) => p.ownership ?? "-" },
        { header: "KYC Status", cell: (p) => p.idNumber, className: "whitespace-nowrap" },
        { header: "Status", cell: (p) => <StatusBadge tone={p.status === "active" ? "success" : "neutral"}>{p.status === "active" ? "Active" : "Inactive"}</StatusBadge> },
        {
          header: "Actions",
          className: "py-3",
          cell: (p) => (
            <div className="flex items-center gap-3.5">
              <ComingSoonButton feature="Related party details" className={rowAction.view} aria-label={`View ${p.name}`}>
                View Details
              </ComingSoonButton>
              <ComingSoonButton feature="Editing related parties" className={rowAction.edit} aria-label={`Edit ${p.name}`}>
                Edit Details
              </ComingSoonButton>
              <ComingSoonButton feature="Removing related parties" className={rowAction.remove} aria-label={`Remove ${p.name}`}>
                Remove
              </ComingSoonButton>
            </div>
          ),
        },
      ]}
    />
  );
}
