import { BookText, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DataTable, EmptyBox, type Column } from "@/components/shared/data-table";
import { DetailList } from "@/components/shared/detail-list";
import { MetricCard } from "@/components/shared/metric-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { UrlDialog } from "@/components/shared/url-dialog";

import { getAccountRestrictions } from "../../activity-data";
import type { AccountDetails, Restriction } from "../../types";
import { detailsHref, formatWat, money, param, type SearchParams } from "./shared";
import { HoldActions } from "./hold-actions";

/** Figma: Account Management → Holds & Liens tab (empty and with data). */
export async function HoldsTab({ account, sp }: { account: AccountDetails; sp: SearchParams }) {
  const data = await getAccountRestrictions(account.accountNumber);
  if (!data) notFound();

  const m = (n: number) => money(n, account.currency);
  const sum = (rows: Restriction[]) => rows.reduce((s, r) => s + r.amount, 0);
  const pendingHolds = data.holds.filter((h) => h.status === "pending-release").length;
  const all = [...data.holds, ...data.liens];
  const selected = all.find((r) => r.id === param(sp, "restriction"));

  const columns: Column<Restriction>[] = [
    { header: "Reference ID", cell: (r) => r.id, className: "whitespace-nowrap" },
    { header: "Type", cell: (r) => (r.kind === "hold" ? "Hold" : "Lien") },
    { header: "Amount", cell: (r) => m(r.amount), className: "tabular-nums whitespace-nowrap" },
    { header: "Reason", cell: (r) => r.reason },
    { header: "Source", cell: (r) => r.source },
    { header: "Date", cell: (r) => formatWat(r.date, false), className: "whitespace-nowrap" },
    { header: "Expiry Date", cell: (r) => formatWat(r.expiry, false), className: "whitespace-nowrap" },
    { header: "Status", cell: (r) => <RestrictionStatus r={r} /> },
    {
      header: "Actions",
      cell: (r) => (
        <Link
          href={detailsHref(account.accountNumber, sp, { restriction: r.id })}
          scroll={false}
          className="rounded-md p-1 whitespace-nowrap text-danger outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          View Details
        </Link>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      <header className="flex flex-col gap-4 rounded-xl bg-card px-4 py-4.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl leading-6 font-medium tracking-paragraph text-deep">Holds &amp; Liens</h2>
          <p className="text-sm leading-5 text-soft">
            Manage reserved funds and legal claims. Current view: {formatWat(data.asOf)}.
          </p>
        </div>
        <HoldActions />
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <MetricCard
          className="gap-5 py-3.5"
          icon={BookText}
          label="Total Active Holds"
          value={m(sum(data.holds))}
          badge={{
            text: `${data.holds.length} ${data.holds.length === 1 ? "hold" : "holds"}${pendingHolds ? `, including ${pendingHolds} pending release` : ""}`,
            tone: data.holds.length ? "highlight" : "neutral",
          }}
        />
        <MetricCard className="gap-5 py-3.5" icon={BookText} label="Total Active Liens" value={m(sum(data.liens))} badge={{ text: `${data.liens.length} active ${data.liens.length === 1 ? "lien" : "liens"}` }} />
        <MetricCard className="gap-5 py-3.5" icon={Lock} label="Available Balance Impact" value={m(sum(all))} badge={{ text: `Available balance: ${m(data.availableAfter)}`, tone: "feature" }} />
        <MetricCard className="gap-5 py-3.5" icon={BookText} label="Pending Releases" value={String(data.pendingReleases)} badge={{ text: "Awaiting release approval" }} />
      </div>

      <section className="flex flex-col gap-4 rounded-xl bg-card px-5 pt-4 pb-4">
        <header className="space-y-1">
          <h2 className="text-base leading-7 font-medium text-deep">Restriction Register</h2>
          <p className="text-sm leading-5 text-soft">
            A hold temporarily or operationally restricts funds. A lien is a legal or contractual claim over funds or assets.
          </p>
        </header>
        <RegisterSection title="Active Holds">
          <DataTable minWidth="min-w-310" rows={data.holds} rowKey={(r) => r.id} columns={columns} empty={<EmptyBox title="No Active Hold Found" description="No active hold has been placed on this account." />} />
        </RegisterSection>
      </section>

      <section className="flex flex-col gap-4 rounded-xl bg-card px-5 pt-4 pb-4">
        <RegisterSection title="Active Liens">
          <DataTable minWidth="min-w-310" rows={data.liens} rowKey={(r) => r.id} columns={columns} empty={<EmptyBox title="No Active Lien Found" description="No active lien has been linked to this account." />} />
        </RegisterSection>
      </section>

      <section className="flex flex-col gap-4 rounded-xl bg-card px-5 pt-4 pb-4">
        <h2 className="text-base leading-7 font-medium text-deep">Restriction History</h2>
        <DataTable
          minWidth="min-w-250"
          rows={data.history}
          rowKey={(e) => `${e.reference}-${e.timestamp}`}
          empty={<EmptyBox title="No Restriction History" description="Holds and liens placed or released on this account will appear here." className="min-h-49" />}
          columns={[
            { header: "Reference ID", cell: (e) => e.reference, className: "whitespace-nowrap" },
            { header: "Event", cell: (e) => e.event },
            { header: "Reason", cell: (e) => e.reason },
            { header: "Source", cell: (e) => e.source },
            { header: "Approval History", cell: (e) => e.approval },
            { header: "Timestamp", cell: (e) => formatWat(e.timestamp).replace(", ", " · ").replace(" WAT", ""), className: "whitespace-nowrap" },
          ]}
        />
      </section>

      {selected && (
        <UrlDialog
          param="restriction"
          section="Holds & Liens"
          title={selected.reason}
          subtitle={`${selected.id} · Account ${account.accountNumber}`}
          footer={
            <div className="space-y-3">
              <h3 className="text-xl leading-6 font-medium tracking-paragraph text-deep">Approval History</h3>
              <ul className="space-y-3">
                {selected.approvals.map((a) => (
                  <li key={`${a.action}-${a.at}`} className="text-xs leading-4 text-mid">
                    {a.action} by {a.by} · {padDay(formatWat(a.at))}
                  </li>
                ))}
              </ul>
            </div>
          }
        >
          <DetailList
            className="gap-y-5"
            items={[
              { label: "Type", value: selected.kind === "hold" ? "Hold" : "Lien" },
              { label: "Status", value: selected.status === "active" ? "Active" : "Pending release" },
              { label: "Restricted Amount", value: m(selected.amount) },
              { label: "Originating Module", value: selected.source },
              { label: "Authority", value: selected.authority },
              { label: "Reason", value: selected.description },
              { label: "Date Applied", value: padDay(formatWat(selected.appliedAt)).replace(", ", " · ") },
              { label: "Expiry Date", value: formatWat(selected.expiry, false) },
            ]}
          />
        </UrlDialog>
      )}
    </div>
  );
}

/** "3 Dec 2026, 08:12 WAT" → "03 Dec 2026, 08:12 WAT" (Figma modal style). */
const padDay = (s: string) => s.replace(/^(\d) /, "0$1 ");

function RegisterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-base leading-6 font-medium text-deep uppercase">{title}</h3>
      {children}
    </div>
  );
}

function RestrictionStatus({ r }: { r: Restriction }) {
  return r.status === "active" ? <StatusBadge tone="success">Active</StatusBadge> : <StatusBadge tone="warning">Pending release</StatusBadge>;
}
