"use client";

import { EllipsisVertical, Eye, PencilLine, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

import type { Customer } from "../types";

const joinedFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

const checkboxClass = "size-4.5 rounded-[4px] border-[1.5px] border-soft bg-card";
const iconButton =
  "inline-flex size-9 items-center justify-center rounded-lg text-mid outline-none transition-colors hover:bg-muted hover:text-deep focus-visible:ring-2 focus-visible:ring-ring/50";

/** Figma: Customer Management table (with row selection). */
export function CustomersTable({ customers }: { customers: Customer[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const allSelected = customers.length > 0 && customers.every((c) => selected.has(c.id));
  const someSelected = !allSelected && customers.some((c) => selected.has(c.id));

  const toggleAll = (checked: boolean) => setSelected(checked ? new Set(customers.map((c) => c.id)) : new Set());
  const toggleOne = (id: string, checked: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });

  const cell = "py-3 pr-5 pl-3 text-sm leading-5 font-medium text-mid";

  return (
    <Table className="min-w-240 tracking-heading">
      <TableHeader>
        <TableRow className="border-0 hover:bg-transparent">
          <TableHead className="h-10.75 bg-muted px-3 py-2">
            <div className="flex items-center gap-2.75">
              <Checkbox
                aria-label="Select all customers on this page"
                className={checkboxClass}
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={toggleAll}
              />
              <span className="text-sm font-medium text-mid">Customer Name</span>
            </div>
          </TableHead>
          {["Email address", "Phone No.", "BVN", "Join On", "Action"].map((h) => (
            <TableHead key={h} className="h-10.75 bg-muted px-3 py-2 text-sm font-medium text-mid">
              {h}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((c) => (
          <TableRow
            key={c.id}
            data-state={selected.has(c.id) ? "selected" : undefined}
            className="border-b border-[#e3e4e6] hover:bg-muted/40 data-[state=selected]:bg-primary-lighter/40"
          >
            <TableCell className={cell}>
              <div className="flex items-center gap-3">
                <Checkbox
                  aria-label={`Select ${c.name}`}
                  className={checkboxClass}
                  checked={selected.has(c.id)}
                  onCheckedChange={(checked) => toggleOne(c.id, checked)}
                />
                <CustomerAvatar customer={c} />
                <span className="truncate">{c.name}</span>
              </div>
            </TableCell>
            <TableCell className={cell}>{c.email}</TableCell>
            <TableCell className={cn(cell, "tabular-nums")}>{c.phone}</TableCell>
            <TableCell className={cn(cell, "tabular-nums")}>{c.bvn}</TableCell>
            <TableCell className={cell}>{joinedFormat.format(new Date(c.joinedAt))}</TableCell>
            <TableCell className="py-3.5 pr-5 pl-3">
              <div className="flex items-center gap-4">
                <Link href={`/customers/${c.id}`} className={iconButton} aria-label={`View ${c.name}`}>
                  <Eye className="size-5" />
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger className={iconButton} aria-label={`More actions for ${c.name}`}>
                    <EllipsisVertical className="size-5" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem render={<Link href={`/customers/${c.id}`} />}>
                      <Eye />
                      View details
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href={`/customers/${c.id}/edit`} />}>
                      <PencilLine />
                      Edit customer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function CustomerAvatar({ customer }: { customer: Customer }) {
  if (customer.avatarUrl) {
    return (
      <Image
        src={customer.avatarUrl}
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0 rounded-full border border-[#c6c9ce] object-cover"
      />
    );
  }
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#c6c9ce] bg-card">
      <User className="size-5 text-mid" aria-hidden />
    </span>
  );
}
