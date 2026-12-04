import type { ReactNode } from "react";

/** Avatar + name + meta line, with a status on the right (Figma account header). */
export function ProfileHeader({ name, meta, status }: { name: string; meta: string[]; status?: ReactNode }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <header className="flex items-center justify-between gap-4 rounded-xl bg-card px-4 py-3.25">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden
          className="flex size-15 shrink-0 items-center justify-center rounded-full bg-faded-lighter text-lg font-medium text-faded"
        >
          {initials}
        </span>
        <div className="min-w-0 space-y-1">
          <h1 className="truncate text-xl leading-6 font-medium tracking-paragraph text-deep">{name}</h1>
          <p className="text-sm leading-5 text-soft">{meta.join("  ·  ")}</p>
        </div>
      </div>
      {status && <div className="shrink-0 p-0.5">{status}</div>}
    </header>
  );
}
