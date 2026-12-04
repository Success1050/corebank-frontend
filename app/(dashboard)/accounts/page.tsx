import type { Metadata } from "next";
import { Suspense } from "react";

import { EmptyMessage } from "@/components/shared/empty-message";
import { Pagination } from "@/components/shared/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { AccountsTable } from "@/features/accounts/components/accounts-table";
import { AccountsToolbar } from "@/features/accounts/components/accounts-toolbar";
import { getAccounts } from "@/features/accounts/data";
import {
  accountStatuses,
  accountTypes,
  currencies,
  type AccountQuery,
} from "@/features/accounts/types";

export const metadata: Metadata = { title: "Account Management" };

type SearchParams = Record<string, string | string[] | undefined>;

/** Only accept values we know, so a hand-edited URL can't break the query. */
function pick<T extends string>(value: unknown, list: readonly { value: T }[]): T | undefined {
  return list.find((o) => o.value === value)?.value;
}

export default function AccountsPage({ searchParams }: PageProps<"/accounts">) {
  return (
    <section className="flex min-h-[calc(100dvh-9rem)] flex-col gap-5 rounded-2xl bg-card px-4 pt-3.5 pb-5 md:px-5">
      <Suspense fallback={<Skeleton className="h-11 w-full" />}>
        <AccountsToolbar />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        {searchParams.then((params) => (
          <AccountsResults params={params} />
        ))}
      </Suspense>
    </section>
  );
}

async function AccountsResults({ params }: { params: SearchParams }) {
  const query: AccountQuery = {
    q: typeof params.q === "string" ? params.q : undefined,
    type: pick(params.type, accountTypes),
    status: pick(params.status, accountStatuses),
    currency: pick(params.currency, currencies),
    page: Number(params.page) || 1,
  };

  const result = await getAccounts(query);
  const filtered = Boolean(query.q || query.type || query.status || query.currency);

  if (result.total === 0) {
    return (
      <EmptyMessage
        title="No Account Found"
        description={
          filtered
            ? "No accounts match your search or filters. Try changing them."
            : "All the upcoming Account will be visible in this section."
        }
      />
    );
  }

  const hrefFor = (p: number) => {
    const next = new URLSearchParams();
    for (const key of ["q", "type", "status", "currency"] as const) {
      const v = query[key];
      if (v) next.set(key, v);
    }
    if (p > 1) next.set("page", String(p));
    const qs = next.toString();
    return qs ? `/accounts?${qs}` : "/accounts";
  };

  return (
    <div className="flex flex-col">
      <AccountsTable accounts={result.items} />
      <Pagination page={result.page} totalPages={result.totalPages} hrefFor={hrefFor} />
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-10.75 w-full" />
      {Array.from({ length: 8 }, (_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  );
}
