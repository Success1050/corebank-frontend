export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  bvn: string;
  /** ISO date */
  joinedAt: string;
  avatarUrl?: string;
};

export const customerSorts = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
] as const;

export type CustomerSort = (typeof customerSorts)[number]["value"];

export type CustomerQuery = {
  q?: string;
  sort?: CustomerSort;
  page?: number;
};

export type { Paginated } from "@/types/api";
