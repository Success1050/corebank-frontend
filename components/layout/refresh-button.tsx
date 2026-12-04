"use client";

import { useQueryClient } from "@tanstack/react-query";
import { RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Re-fetches Server Component data and all client queries on the page. */
export function RefreshButton() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [pending, startTransition] = useTransition();

  const refresh = () =>
    startTransition(async () => {
      router.refresh();
      await queryClient.invalidateQueries();
    });

  return (
    <Button
      onClick={refresh}
      disabled={pending}
      aria-label="Refresh"
      className="h-11 gap-1 rounded-[10px] px-3 text-sm leading-5 font-medium max-sm:w-11 sm:w-38.5"
    >
      <RotateCw className={cn("size-5", pending && "animate-spin")} aria-hidden />
      <span className="px-1 max-sm:sr-only">Refresh</span>
    </Button>
  );
}
