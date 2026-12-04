"use client";

import { Loader2, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useUrlParams } from "@/hooks/use-url-params";
import { cn } from "@/lib/utils";

type SearchInputProps = {
  /** URL search param to write to (default "q"). */
  param?: string;
  placeholder?: string;
  className?: string;
  /** Debounce in ms before the URL updates. */
  delay?: number;
};

/**
 * Search box that syncs to the URL (?q=...) after the user stops typing.
 * The page's Server Component reads the param and renders the results, so
 * results are server-rendered, shareable and survive refresh.
 */
export function SearchInput({ param = "q", placeholder = "Search", className, delay = 350 }: SearchInputProps) {
  const { get, set, pending } = useUrlParams();
  const [value, setValue] = useState(get(param) ?? "");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (next: string) => {
    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => set({ [param]: next.trim() || null }), delay);
  };

  return (
    <label
      className={cn(
        "flex h-9.5 items-center gap-2.25 rounded-[10px] border border-[#c6c9ce] bg-card px-2 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20",
        className,
      )}
    >
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => update(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm leading-5 text-deep outline-none placeholder:text-soft [&::-webkit-search-cancel-button]:hidden"
      />
      {pending ? (
        <Loader2 className="size-5 shrink-0 animate-spin text-soft" aria-hidden />
      ) : (
        <Search className="size-5 shrink-0 text-soft" aria-hidden />
      )}
    </label>
  );
}
