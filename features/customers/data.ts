import "server-only";

import type { Customer, CustomerQuery, CustomerSort, Paginated } from "./types";

export const CUSTOMERS_PAGE_SIZE = 13; // matches the Figma table

/**
 * Data access for the Customers page. Runs on the server only.
 *
 * TODO(backend): replace the mock below with
 *   backendFetch<Paginated<Customer>>(`customers?${new URLSearchParams(...)}`)
 * The page and components only depend on this function's signature.
 */
export async function getCustomers({ q, sort = "newest", page = 1 }: CustomerQuery): Promise<Paginated<Customer>> {
  const term = q?.trim().toLowerCase();
  const filtered = term
    ? MOCK_CUSTOMERS.filter((c) =>
        [c.name, c.email, c.phone, c.bvn].some((field) => field.toLowerCase().includes(term)),
      )
    : MOCK_CUSTOMERS;

  const sorted = [...filtered].sort(sorters[sort] ?? sorters.newest);
  const totalPages = Math.max(1, Math.ceil(sorted.length / CUSTOMERS_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * CUSTOMERS_PAGE_SIZE;

  return {
    items: sorted.slice(start, start + CUSTOMERS_PAGE_SIZE),
    page: current,
    totalPages,
    total: sorted.length,
  };
}

/** One customer by id, or null. TODO(backend): backendFetch<Customer>(`customers/${id}`) */
export async function getCustomer(id: string): Promise<Customer | null> {
  return MOCK_CUSTOMERS.find((c) => c.id === id) ?? null;
}

const sorters: Record<CustomerSort, (a: Customer, b: Customer) => number> = {
  newest: (a, b) => b.joinedAt.localeCompare(a.joinedAt),
  oldest: (a, b) => a.joinedAt.localeCompare(b.joinedAt),
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
};

/* ---------------- TEMPORARY mock data (208 rows = 16 pages) ---------------- */

const FIRST = ["Adebayo", "Chinelo", "Folashade", "Chinonso", "Amara", "Emeka", "Ngozi", "Tunde", "Kemi", "Ifeanyi", "Zainab", "Musa", "Bisi"];
const LAST = ["Tunde", "Okafor", "Akinola", "Okeke", "Nwosu", "Obi", "Adeyemi", "Bello", "Eze", "Lawal", "Usman", "Balogun", "Ogunleye", "Ibrahim", "Afolabi", "Nnamdi"];
const DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "example.com"];

const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "cus_0001",
    name: "Omowaye Gbotemi",
    email: "omowayeg****@gmail.com",
    phone: "+2348143234239",
    bvn: "334456533345",
    joinedAt: "2026-11-07",
    avatarUrl: "/mock/avatar-1.png",
  },
  ...Array.from({ length: 207 }, (_, i): Customer => {
    const first = FIRST[i % FIRST.length];
    const last = LAST[(i * 7) % LAST.length];
    const day = new Date(Date.UTC(2026, 10, 6) - i * 86_400_000 * 2);
    return {
      id: `cus_${String(i + 2).padStart(4, "0")}`,
      name: `${first} ${last}`,
      email: `${first}.${last}${i}@${DOMAINS[i % DOMAINS.length]}`.toLowerCase(),
      phone: `+23480${String(30000000 + i * 7919).padStart(8, "0")}`,
      bvn: String(22100000000 + i * 104729).padStart(11, "0"),
      joinedAt: day.toISOString().slice(0, 10),
    };
  }),
];
