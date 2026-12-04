"use client";

import { ChevronDown, LogOut } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { logoutAction } from "@/features/auth/actions";
import type { AccountType, SessionUser } from "@/types/auth";

const roleLabel: Record<AccountType, string> = {
  staff: "Staff",
  agent: "Agent",
  customer: "Customer",
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/** Sidebar footer account button (Figma: "Sidebar Footer"). */
export function SidebarUser({ user }: { user: SessionUser }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center gap-3 rounded-[10px] p-3 text-left outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50">
        <Avatar className="size-10">
          <AvatarFallback className="bg-primary-lighter text-sm font-medium text-primary">{initials(user.name)}</AvatarFallback>
        </Avatar>
        <span className="min-w-0 flex-1 space-y-1">
          <span className="block truncate text-sm leading-5 font-medium text-deep">{user.name}</span>
          <span className="block truncate text-xs leading-4 text-soft">{roleLabel[user.accountType]}</span>
        </span>
        <ChevronDown className="size-6 shrink-0 text-mid" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-(--anchor-width) min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="truncate">{user.email}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => void logoutAction()}>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SidebarUserSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
}
