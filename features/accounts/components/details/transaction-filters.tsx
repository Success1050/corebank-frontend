"use client";

import { UrlSelect } from "@/components/shared/url-select";

import {
  amountRanges,
  transactionChannels,
  transactionDirections,
  transactionStatuses,
  transactionTypes,
} from "../../types";

/** Figma filter row: Date Range · Type · Status · Credits/Debits · Channel · Amount. */
export function TransactionFilters({ months }: { months: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-[minmax(0,17.75rem)_repeat(5,minmax(0,10.25rem))] 2xl:gap-4.5">
      <UrlSelect param="month" label="Date Range" options={months} allLabel="All dates" icon="calendar" className="col-span-2 lg:col-span-1" />
      <UrlSelect param="type" label="Transaction Type" options={transactionTypes} allLabel="All Types" />
      <UrlSelect param="status" label="Transaction Status" options={transactionStatuses} allLabel="All Status" />
      <UrlSelect param="direction" label="Credits/Debits" options={transactionDirections} allLabel="All Directions" />
      <UrlSelect param="channel" label="Transaction Channel" options={transactionChannels} allLabel="All Channels" />
      <UrlSelect param="amount" label="Amount Range" options={amountRanges} allLabel="Any Amount" />
    </div>
  );
}
