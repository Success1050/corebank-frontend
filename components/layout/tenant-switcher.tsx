import { ChevronsUpDown } from "lucide-react";
import Image from "next/image";

/**
 * Tenant header at the top of the sidebar. Static for now — becomes a
 * dropdown once the backend exposes the user's tenants.
 */
export function TenantSwitcher({ name = "Davenport MFB", product = "Core Banking" }) {
  return (
    <div className="flex w-full items-center gap-3 rounded-[10px] p-3">
      <Image src="/brand/tenant-logo.svg" alt="" width={40} height={40} priority className="size-10 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="truncate text-sm leading-5 font-medium text-deep">{name}</p>
        <p className="truncate text-xs leading-4 text-soft">{product}</p>
      </div>
      <ChevronsUpDown className="size-6 shrink-0 text-soft" aria-hidden />
    </div>
  );
}
