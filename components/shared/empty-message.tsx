import { cn } from "@/lib/utils";

/** Centered "nothing here yet" text block (Figma: "Sentence"). Fills its parent. */
export function EmptyMessage({
  title,
  description,
  className,
}: {
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-1 items-center justify-center p-6", className)}>
      <div className="max-w-74.5 space-y-1 text-center">
        <p className="text-base leading-7 font-medium text-grey-800">{title}</p>
        <p className="text-sm leading-5 text-grey-500">{description}</p>
      </div>
    </div>
  );
}
