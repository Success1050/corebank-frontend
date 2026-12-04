"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import { findNavItem } from "./nav-config";

/** "CBA > Welcome" breadcrumb + live "10:32 am | Tue, 20 Nov. 2026" line. */
export function HeaderTitle() {
  const pathname = usePathname();
  const title = findNavItem(pathname)?.title ?? "";

  return (
    <div className="min-w-0 flex-1 space-y-1">
      <p className="truncate text-lg leading-6 font-medium tracking-paragraph text-deep md:text-xl">
        <span className="text-disabled">CBA &gt;</span> {title}
      </p>
      <CurrentDateTime />
    </div>
  );
}

/** Prerendered placeholder with the same size as HeaderTitle. */
export function HeaderTitleSkeleton() {
  return (
    <div className="min-w-0 flex-1 space-y-1" aria-hidden>
      <p className="text-lg leading-6 font-medium tracking-paragraph text-disabled md:text-xl">CBA &gt;</p>
      <p className="h-5" />
    </div>
  );
}

const subscribeToMinute =(callback: () => void) => {
  const id = setInterval(callback, 15_000);
  return () => clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);
const noServerTime = () => null;

/** Rendered only in the browser (server time/timezone would differ). */
function CurrentDateTime() {
  const minute = useSyncExternalStore(subscribeToMinute, currentMinute, noServerTime);

  return (
    <p className="h-5 truncate text-sm leading-5 text-soft" suppressHydrationWarning>
      {minute !== null && formatDateTime(new Date(minute * 60_000))}
    </p>
  );
}

function formatDateTime(date: Date) {
  const time = date
    .toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true })
    .toLowerCase();
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  const month = date.toLocaleDateString("en-GB", { month: "short" });
  return `${time} | ${weekday}, ${date.getDate()} ${month}. ${date.getFullYear()}`;
}
