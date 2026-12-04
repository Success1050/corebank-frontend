import { cn } from "@/lib/utils";

/** Tinted strip that titles a group of cards (Figma: "Real-time Operation"). */
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("rounded-lg bg-primary-lighter px-3.5 py-2 text-base leading-7 font-medium text-primary", className)}>
      {children}
    </h2>
  );
}
