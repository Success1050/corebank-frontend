import { Download, EllipsisVertical, Eye, File } from "lucide-react";

import { ComingSoonButton } from "@/components/shared/coming-soon-button";
import { DataTable, EmptyBox } from "@/components/shared/data-table";
import { Checkbox } from "@/components/ui/checkbox";

import type { CustomerDocument } from "../../details-types";
import { formatWat } from "./shared";

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-lg text-mid outline-none transition-colors hover:bg-muted hover:text-deep focus-visible:ring-2 focus-visible:ring-ring/50";

/** Figma: Customer Management → KYC & Documents tab. */
export function KycTab({ documents }: { documents: CustomerDocument[] }) {
  return (
    <section className="rounded-xl bg-card px-2.5 py-2.5">
      <DataTable
        minWidth="min-w-230"
        rows={documents}
        rowKey={(d) => d.id}
        empty={<EmptyBox className="min-h-40" title="No Document Found" description="KYC documents uploaded for this customer will appear here." />}
        columns={[
          {
            header: "Document Name",
            className: "py-3",
            cell: (d) => (
              <div className="flex items-center gap-3">
                <Checkbox aria-label={`Select ${d.name}`} className="size-4.5 rounded-[4px] border-[1.5px] border-soft bg-card" />
                <FileBadge type={d.fileType} />
                <div className="min-w-0">
                  <p className="truncate text-sm leading-5 font-medium text-mid">{d.name}</p>
                  <p className="text-xs leading-4 text-soft">{d.sizeMb} MB</p>
                </div>
              </div>
            ),
          },
          { header: "Document Type", cell: (d) => d.type },
          { header: "Verification Date", cell: (d) => formatWat(d.verifiedAt, false), className: "whitespace-nowrap" },
          { header: "Channel", cell: (d) => d.channel },
          {
            header: "Actions",
            className: "py-3",
            cell: (d) => (
              <div className="flex items-center gap-3">
                <ComingSoonButton feature="Document preview" className={iconButton} aria-label={`View ${d.name}`}>
                  <Eye className="size-5" />
                </ComingSoonButton>
                <ComingSoonButton feature="Document download" className={iconButton} aria-label={`Download ${d.name}`}>
                  <Download className="size-5" />
                </ComingSoonButton>
                <ComingSoonButton feature="Document actions" className={iconButton} aria-label={`More actions for ${d.name}`}>
                  <EllipsisVertical className="size-5" />
                </ComingSoonButton>
              </div>
            ),
          },
        ]}
      />
    </section>
  );
}

/** File icon with a small coloured type label (Figma JPEG icon). */
function FileBadge({ type }: { type: CustomerDocument["fileType"] }) {
  return (
    <span className="relative inline-flex size-8 shrink-0 items-center justify-center text-soft" aria-hidden>
      <File className="size-8 stroke-1" />
      <span className="absolute bottom-1 -left-0.5 rounded-[3px] bg-information px-0.5 text-[7px] leading-2.5 font-bold text-white">{type}</span>
    </span>
  );
}
