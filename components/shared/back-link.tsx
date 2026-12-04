import { ArrowLeft } from "lucide-react";
import Link from "next/link";

/** "← Back to …" pill shown above detail pages. */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 self-start rounded-lg bg-card px-3 py-2 text-sm leading-5 font-medium text-mid outline-none transition-colors hover:text-deep focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <ArrowLeft className="size-5" aria-hidden />
      {children}
    </Link>
  );
}
