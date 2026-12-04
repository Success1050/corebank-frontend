import type { Metadata } from "next";
import { Suspense } from "react";

import { EmptyMessage } from "@/components/shared/empty-message";
import { Pagination } from "@/components/shared/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { CustomersTable } from "@/features/customers/components/customers-table";
import { CustomersToolbar } from "@/features/customers/components/customers-toolbar";
import { getCustomers } from "@/features/customers/data";
import { customerSorts, type CustomerSort } from "@/features/customers/types";

export const metadata: Metadata = { title: "Customer Management" };

type SearchParams = Record<string, string | string[] | undefined>;

export default function CustomersPage({ searchParams }: PageProps<"/customers">) {
  return (
    <section className="flex min-h-[calc(100dvh-9rem)] flex-col gap-5 rounded-2xl bg-card px-4 pt-3.5 pb-5 md:px-5">
      {/* Toolbar reads the URL on the client → needs its own boundary. */}
      <Suspense fallback={<Skeleton className="h-11 w-full" />}>
        <CustomersToolbar />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        {searchParams.then((params) => (
          <CustomersResults params={params} />
        ))}
      </Suspense>
    </section>
  );
}

async function CustomersResults({ params }: { params: SearchParams }) {
  const q = typeof params.q === "string" ? params.q : undefined;
  const sortParam = typeof params.sort === "string" ? params.sort : undefined;
  const sort = customerSorts.some((s) => s.value === sortParam) ? (sortParam as CustomerSort) : undefined;
  const page = Number(params.page) || 1;

  const result = await getCustomers({ q, sort, page });

  if (result.total === 0) {
    return q ? (
      <EmptyMessage title="No Customer Found" description={`No customers match “${q}”. Try a different name, email, phone or BVN.`} />
    ) : (
      <EmptyMessage title="No Customer Found" description="All the upcoming Customer will be visible in this section." />
    );
  }

  const hrefFor = (p: number) => {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (sort) next.set("sort", sort);
    if (p > 1) next.set("page", String(p));
    const qs = next.toString();
    return qs ? `/customers?${qs}` : "/customers";
  };

  return (
    <div className="flex flex-col">
      <CustomersTable customers={result.items} />
      <Pagination page={result.page} totalPages={result.totalPages} hrefFor={hrefFor} />
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-10.75 w-full" />
      {Array.from({ length: 8 }, (_, i) => (
        <Skeleton key={i} className="h-14 w-full" />
      ))}
    </div>
  );
}
