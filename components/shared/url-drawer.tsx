"use client";

import { useState, type ReactNode } from "react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useUrlParams } from "@/hooks/use-url-params";

type UrlDrawerProps = {
  /** URL param that holds the open item's id, e.g. "txn". */
  param: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

/**
 * Right-side drawer whose open state lives in the URL (?txn=ID), so a
 * specific record can be linked to and survives refresh. The server renders
 * the content; closing just removes the param (keeping the current page).
 */
export function UrlDrawer({ param, title, subtitle, children }: UrlDrawerProps) {
  const { get, set } = useUrlParams();
  // Close instantly on the client; the URL update (and server re-render) follows.
  const [open, setOpen] = useState(true);

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) return;
        setOpen(false);
        set({ [param]: null, page: get("page") });
      }}
    >
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 data-[side=right]:sm:max-w-132">
        <SheetHeader className="gap-1 border-b border-[#e3e4e6] px-5 pt-14 pb-3">
          <SheetTitle className="text-base leading-6 font-medium text-deep">{title}</SheetTitle>
          {subtitle && <SheetDescription className="text-xs leading-4 text-mid">{subtitle}</SheetDescription>}
        </SheetHeader>
        <div className="flex flex-col gap-5 px-5 py-6">{children}</div>
      </SheetContent>
    </Sheet>
  );
}

/** A titled group inside a drawer, separated by a rule (Figma "Posting & balances"). */
export function DrawerSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5 border-b border-[#e3e4e6] pb-5 last:border-b-0">
      <h3 className="text-base leading-6 font-medium text-deep">{title}</h3>
      {children}
    </section>
  );
}
