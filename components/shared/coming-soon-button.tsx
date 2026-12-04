"use client";

import type { ComponentProps } from "react";
import { toast } from "sonner";

/**
 * A button for actions whose flow isn't designed/built yet. Shows a toast
 * instead of doing nothing, so the UI is complete and honest about it.
 */
export function ComingSoonButton({
  feature,
  ...props
}: Omit<ComponentProps<"button">, "onClick" | "type"> & { feature: string }) {
  return <button type="button" onClick={() => toast.info(`${feature} is coming soon`)} {...props} />;
}
