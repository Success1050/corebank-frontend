import { ListFilter, LockKeyholeOpen, Plus } from "lucide-react";
import Link from "next/link";

import { ComingSoonButton } from "@/components/shared/coming-soon-button";
import { DataTable } from "@/components/shared/data-table";
import { DetailList } from "@/components/shared/detail-list";
import { EmptyMessage } from "@/components/shared/empty-message";
import { rowAction } from "@/components/shared/row-actions";
import { SearchInput } from "@/components/shared/search-input";
import { toolbarActionClass, toolbarButtonClass } from "@/components/shared/button-styles";
import { UrlFilter } from "@/components/shared/toolbar";
import { DrawerSection, UrlDrawer } from "@/components/shared/url-drawer";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";

import { getCustomerNotes } from "../../details-data";
import { customerHref, formatWat, param, stamp, type SearchParams } from "./shared";

const sorts = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title (A–Z)" },
] as const;

/** Figma: Customer Management → Notes tab (empty and with data). */
export async function NotesTab({ customerId, sp }: { customerId: string; sp: SearchParams }) {
  const notes = await getCustomerNotes(customerId, { q: param(sp, "q"), sort: param(sp, "sort") });
  const selected = notes.find((n) => n.id === param(sp, "note"));
  const searching = Boolean(param(sp, "q"));

  return (
    <section className="flex min-h-[calc(100dvh-24rem)] flex-col gap-5 rounded-xl bg-card px-4.5 py-3.5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <SearchInput placeholder="Search" className="w-full sm:w-90" />
          <ComingSoonButton feature="Filtering notes" className={cn(toolbarButtonClass, "px-4")}>
            <ListFilter className="size-5" aria-hidden />
            <span className="px-1">Filter</span>
          </ComingSoonButton>
          <UrlFilter param="sort" label="Sort by" options={sorts} />
        </div>
        <ComingSoonButton feature="Adding notes" className={cn(toolbarActionClass, "bg-primary text-primary-foreground hover:bg-primary/90")}>
          <Plus className="size-5" aria-hidden />
          <span className="px-1">Add Notes</span>
        </ComingSoonButton>
      </div>

      {notes.length === 0 ? (
        <EmptyMessage
          title="No Note Found"
          description={searching ? "No notes match your search." : "All the upcoming Note will be visible in this section."}
        />
      ) : (
        <DataTable
          minWidth="min-w-250"
          rows={notes}
          rowKey={(n) => n.id}
          columns={[
            { header: "Note Title", cell: (n) => n.title },
            { header: "Category", cell: (n) => n.category },
            { header: "Created by", cell: (n) => n.createdBy },
            { header: "Date Created", cell: (n) => formatShortDate(n.createdAt), className: "whitespace-nowrap" },
            { header: "Last Updated", cell: (n) => stamp(n.updatedAt), className: "whitespace-nowrap" },
            {
              header: "Actions",
              className: "py-3",
              cell: (n) => (
                <div className="flex items-center gap-3.5">
                  <Link href={customerHref(customerId, sp, { note: n.id })} scroll={false} className={rowAction.view}>
                    View Note
                  </Link>
                  <ComingSoonButton feature="Editing notes" className={rowAction.edit}>Edit Note</ComingSoonButton>
                  <ComingSoonButton feature="Removing notes" className={rowAction.remove}>
                    <LockKeyholeOpen className="size-5" aria-hidden />
                    Remove
                  </ComingSoonButton>
                </div>
              ),
            },
          ]}
        />
      )}

      {selected && (
        <UrlDrawer param="note" title={selected.title} subtitle={selected.category}>
          <DrawerSection title="Note">
            <p className="text-base leading-6 whitespace-pre-line text-deep">{selected.body}</p>
          </DrawerSection>
          <DrawerSection title="Details">
            <DetailList
              items={[
                { label: "Created by", value: selected.createdBy },
                { label: "Date Created", value: formatWat(selected.createdAt) },
                { label: "Last Updated", value: formatWat(selected.updatedAt) },
              ]}
            />
          </DrawerSection>
        </UrlDrawer>
      )}
    </section>
  );
}

