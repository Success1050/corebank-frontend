import Link from "next/link";

import { DataTable } from "@/components/shared/data-table";
import { DetailList } from "@/components/shared/detail-list";
import { EmptyMessage } from "@/components/shared/empty-message";
import { Pagination } from "@/components/shared/pagination";
import { rowAction } from "@/components/shared/row-actions";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { UrlFilter } from "@/components/shared/toolbar";
import { DrawerSection, UrlDrawer } from "@/components/shared/url-drawer";

import { getAuditHistory } from "../../details-data";
import { customerHref, formatWat, param, stamp, type SearchParams } from "./shared";

const PAGE_SIZE = 9;
const statuses = [
  { value: "successful", label: "Successful" },
  { value: "failed", label: "Failed" },
] as const;

/** Figma: Customer Management → Audit History tab (empty and with data). */
export async function AuditTab({ customerId, sp }: { customerId: string; sp: SearchParams }) {
  const events = await getAuditHistory(customerId, { q: param(sp, "q"), status: param(sp, "status") });
  const totalPages = Math.max(1, Math.ceil(events.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(param(sp, "page")) || 1), totalPages);
  const rows = events.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const selected = events.find((e) => e.id === param(sp, "event"));
  const filtered = Boolean(param(sp, "q") || param(sp, "status"));

  return (
    <section className="flex min-h-[calc(100dvh-24rem)] flex-col gap-5 rounded-xl bg-card px-4.5 py-3.5">
      <div className="flex flex-wrap items-center gap-4">
        <SearchInput placeholder="Search" className="w-full sm:w-90" />
        <UrlFilter param="status" label="Filter" options={statuses} />
      </div>

      {events.length === 0 ? (
        <EmptyMessage
          title="No Audit Activities Recorded"
          description={filtered ? "No activities match your search or filter." : "All the upcoming Activity will be visible in this section."}
        />
      ) : (
        <div className="flex flex-col">
          <DataTable
            minWidth="min-w-300"
            rows={rows}
            rowKey={(e) => e.id}
            columns={[
              { header: "Event ID", cell: (e) => e.id, className: "whitespace-nowrap" },
              { header: "Time & Date", cell: (e) => stamp(e.at, false), className: "whitespace-nowrap" },
              { header: "User", cell: (e) => e.user },
              { header: "Activity", cell: (e) => e.activity },
              { header: "Module", cell: (e) => e.module, className: "whitespace-nowrap" },
              { header: "Related Record", cell: (e) => e.record, className: "min-w-40 max-w-48 whitespace-normal" },
              { header: "IP Address", cell: (e) => e.ip, className: "tabular-nums" },
              { header: "Status", cell: (e) => <StatusBadge tone={e.status === "successful" ? "success" : "danger"}>{e.status === "successful" ? "Successful" : "Failed"}</StatusBadge> },
              {
                header: "Actions",
                cell: (e) => (
                  <Link href={customerHref(customerId, sp, { event: e.id })} scroll={false} className={rowAction.link}>
                    View Details
                  </Link>
                ),
              },
            ]}
          />
          <Pagination page={page} totalPages={totalPages} hrefFor={(p) => customerHref(customerId, sp, { page: p > 1 ? String(p) : null, event: null })} />
        </div>
      )}

      {selected && (
        <UrlDrawer param="event" title="Audit Event" subtitle={selected.id}>
          <DrawerSection title="Activity">
            <DetailList
              items={[
                { label: "Activity", value: selected.activity },
                { label: "Status", value: <StatusBadge tone={selected.status === "successful" ? "success" : "danger"}>{selected.status === "successful" ? "Successful" : "Failed"}</StatusBadge> },
                { label: "Performed by", value: selected.user },
                { label: "Time & Date", value: formatWat(selected.at) },
                { label: "Module", value: selected.module },
                { label: "Related Record", value: selected.record },
                { label: "IP Address", value: selected.ip },
              ]}
            />
          </DrawerSection>
        </UrlDrawer>
      )}
    </section>
  );
}
