import "server-only";

import { getTransactionsForAccounts } from "@/features/accounts/activity-data";
import { getAccountsByCustomer } from "@/features/accounts/data";

import { getCustomer } from "./data";
import type {
  AuditEvent,
  CustomerCase,
  CustomerDocument,
  CustomerNote,
  CustomerProfile,
  RelatedParty,
} from "./details-types";

/**
 * Customer details (all tabs). Server-only.
 * TODO(backend): replace each mock with backendFetch(`customers/${id}/...`).
 * Only the first Figma customer (cus_0001) has data, so the others show the empty states.
 */

const RICH = "cus_0001";

export async function getCustomerProfile(id: string): Promise<CustomerProfile | null> {
  const c = await getCustomer(id);
  if (!c) return null;
  const [first, ...rest] = c.name.split(" ");
  const last = rest.join(" ");
  const index = Number(id.replace(/\D/g, "")) || 1;

  if (id === RICH) {
    return {
      id,
      customerNumber: "8474549393",
      firstName: "Gbotemi",
      middleName: "Matthew",
      lastName: "Omowaye",
      dateOfBirth: "1998-11-12",
      gender: "Male",
      nationality: "Nigerian",
      maritalStatus: "Married",
      occupation: "Software Designer",
      bvn: c.bvn,
      nin: "45534729677",
      status: "active",
      phone: "+2348132456745",
      altPhone: null,
      email: "wayetemi@gmail.com",
      state: "Ekiti",
      lga: "Ikole",
      country: "Nigeria",
      address: "Plot 2974 Shehu Shagari Way, Maitama, Abuja 900271, Federal Capital Territory, Nigeria",
    };
  }
  return {
    id,
    customerNumber: String(8_474_549_393 + index),
    firstName: first,
    middleName: "",
    lastName: last,
    dateOfBirth: "1990-01-01",
    gender: index % 2 ? "Female" : "Male",
    nationality: "Nigerian",
    maritalStatus: "Single",
    occupation: "Trader",
    bvn: c.bvn,
    nin: String(40_000_000_000 + index * 7919),
    status: "active",
    phone: c.phone,
    altPhone: null,
    email: c.email,
    state: "Lagos",
    lga: "Ikeja",
    country: "Nigeria",
    address: "12 Allen Avenue, Ikeja, Lagos, Nigeria",
  };
}

export async function getCustomerDocuments(id: string): Promise<CustomerDocument[]> {
  if (id !== RICH) return [];
  return [
    { id: "doc_1", name: "My NIN Document", fileType: "JPEG", sizeMb: 12.9, type: "National Identification Card", verifiedAt: "2026-11-20", channel: "Dojah Services" },
    { id: "doc_2", name: "Nepa Bill", fileType: "JPEG", sizeMb: 5.9, type: "Proof of address", verifiedAt: "2026-11-20", channel: "Dojah Services" },
  ];
}

export async function getCustomerAccounts(id: string) {
  const c = await getCustomer(id);
  return c ? getAccountsByCustomer(c.name) : [];
}

export async function getCustomerTransactions(id: string, { q, direction }: { q?: string; direction?: string }) {
  const accounts = await getCustomerAccounts(id);
  const all = await getTransactionsForAccounts(accounts.map((a) => a.accountNumber));
  const term = q?.trim().toLowerCase();
  return all.filter(
    (t) =>
      (!term || t.id.toLowerCase().includes(term) || t.accountNumber.includes(term) || t.narration.toLowerCase().includes(term)) &&
      (!direction || t.direction === direction),
  );
}

export async function getRelatedParties(id: string): Promise<RelatedParty[]> {
  if (id !== RICH) return [];
  return [
    { id: "rp_1", name: "Samuel Tofunmi", group: "individual", partyType: "Next of Kin", relationship: "Brother", ownership: null, idNumber: "23772***36373 (NIN)", status: "active" },
    { id: "rp_2", name: "Micheal Feranmi", group: "individual", partyType: "Guarantor", relationship: "Brother", ownership: null, idNumber: "34322***3656 (NIN)", status: "active" },
    { id: "rp_3", name: "Gbotemi Designs Ltd", group: "business", partyType: "Director", relationship: "Owner", ownership: "60%", idNumber: "RC-184***92 (CAC)", status: "active" },
    { id: "rp_4", name: "Wayetemi Ventures", group: "business", partyType: "Shareholder", relationship: "Partner", ownership: "25%", idNumber: "BN-339***10 (CAC)", status: "active" },
  ];
}

export async function getCustomerCases(id: string): Promise<CustomerCase[]> {
  if (id !== RICH) return [];
  return [
    { id: "#84KE83JJ4777", alertType: "AML", severity: "Medium", raisedAt: "2026-11-23", officer: "Miracle Peter", status: "under-review" },
    { id: "#84KE83JJ4778", alertType: "Sanction", severity: "Critical", raisedAt: "2026-11-23", officer: "Miracle Peter", status: "resolved" },
  ];
}

export async function getCustomerNotes(id: string, { q, sort }: { q?: string; sort?: string }): Promise<CustomerNote[]> {
  if (id !== RICH) return [];
  const notes: CustomerNote[] = [
    { id: "note_1", title: "Annual KYC review completed", category: "KYC Follow-up", body: "Annual KYC review completed. All documents are current and verified via Dojah.", createdBy: "Miracle Peter", createdAt: "2026-11-23T08:41:33Z", updatedAt: "2026-11-23T08:41:33Z" },
    { id: "note_2", title: "Address change requested", category: "Customer Request", body: "Customer requested an address update; proof of address received and pending review.", createdBy: "Aurora West", createdAt: "2026-11-21T10:15:00Z", updatedAt: "2026-11-22T09:02:00Z" },
  ];
  const term = q?.trim().toLowerCase();
  const filtered = term ? notes.filter((n) => `${n.title} ${n.category} ${n.createdBy}`.toLowerCase().includes(term)) : notes;
  return [...filtered].sort((a, b) =>
    sort === "oldest" ? a.createdAt.localeCompare(b.createdAt) : sort === "title" ? a.title.localeCompare(b.title) : b.createdAt.localeCompare(a.createdAt),
  );
}

export async function getAuditHistory(id: string, { q, status }: { q?: string; status?: string }): Promise<AuditEvent[]> {
  if (id !== RICH) return [];
  const rows: [string, string, string, string, string, AuditEvent["status"]][] = [
    ["2026-11-23T08:41:00Z", "Miracle Peter", "Customer Created", "Account Created", "192.168.1.1", "successful"],
    ["2026-11-23T08:41:30Z", "Miracle Peter", "KYC Document verified", "KYC & Documents", "192.168.1.1", "successful"],
    ["2026-11-24T09:15:00Z", "Aurora West", "Address proof submitted", "Account Settings", "10.0.0.5", "successful"],
    ["2026-11-25T10:30:00Z", "Jasper Lin", "Bank details confirmed", "Transaction History", "172.16.254.3", "failed"],
    ["2026-11-26T13:05:00Z", "Celeste Monroe", "Email address verified", "Security & Privacy", "192.168.0.100", "successful"],
    ["2026-11-27T15:45:00Z", "Theo Ramirez", "Phone number validated", "Notification Preferences", "8.8.8.8", "successful"],
    ["2026-11-28T17:20:00Z", "Nina Patel", "Identity photo uploaded", "Linked Accounts", "203.0.113.45", "successful"],
    ["2026-11-29T19:00:00Z", "Elijah Ford", "Background check completed", "Support Tickets", "198.51.100.22", "successful"],
  ];
  const events = rows.map(([at, user, activity, record, ip, st], i) => ({
    id: `AUD-2509${17 + i}`,
    at,
    user,
    activity,
    module: "Customer Mgt.",
    record: i === 0 ? record : `${record} (Omowaye Gbotemi)`,
    ip,
    status: st,
  }));
  const term = q?.trim().toLowerCase();
  return events
    .filter((e) => (!term || `${e.id} ${e.user} ${e.activity} ${e.record}`.toLowerCase().includes(term)) && (!status || e.status === status))
    .sort((a, b) => b.at.localeCompare(a.at));
}
