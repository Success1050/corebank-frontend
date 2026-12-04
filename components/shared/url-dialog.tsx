"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useUrlParams } from "@/hooks/use-url-params";

type UrlDialogProps = {
  /** URL param holding the open record's id, e.g. "restriction". */
  param: string;
  /** Breadcrumb under the tenant name, e.g. "Holds & Liens". */
  section: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** Grey band at the bottom (Figma "Approval History"). */
  footer?: ReactNode;
};

/**
 * Centered record modal (Figma Holds & Liens details) whose open state lives in
 * the URL, so it can be linked to and survives refresh. Closes instantly;
 * the URL update follows.
 */
export function UrlDialog({ param, section, title, subtitle, children, footer }: UrlDialogProps) {
  const { get, set } = useUrlParams();
  const [open, setOpen] = useState(true);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) return;
        setOpen(false);
        set({ [param]: null, page: get("page") });
      }}
    >
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-200">
        <div className="flex items-center gap-3 border-b border-[#e3e4e6] px-5 py-3.5 pr-12">
          <Image src="/brand/tenant-logo.svg" alt="" width={40} height={40} className="size-10 shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-sm leading-5 font-medium text-deep">Davenport MFB</p>
            <p className="truncate text-xs leading-4 text-soft">Core Banking / {section}</p>
          </div>
        </div>

        <div className="flex flex-col gap-8 px-6 pt-4 pb-6">
          <div className="space-y-1">
            <DialogTitle className="text-2xl leading-8 font-medium tracking-paragraph text-deep">{title}</DialogTitle>
            {subtitle && <DialogDescription className="text-xs leading-4 text-mid">{subtitle}</DialogDescription>}
          </div>
          {children}
        </div>

        {footer && <div className="bg-muted px-6 py-4">{footer}</div>}
      </DialogContent>
    </Dialog>
  );
}
