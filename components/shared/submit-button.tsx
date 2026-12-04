"use client";

import { Loader2 } from "lucide-react";
import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

type SubmitButtonProps = ComponentProps<typeof Button> & {
  /** Override the form's own pending state (e.g. from useActionState). */
  pending?: boolean;
  pendingText?: string;
};

/** Submit button that shows a spinner while its parent <form> submits. */
export function SubmitButton({ children, pending, pendingText, disabled, ...props }: SubmitButtonProps) {
  const status = useFormStatus();
  const isPending = pending ?? status.pending;

  return (
    <Button type="submit" disabled={disabled || isPending} aria-busy={isPending} {...props}>
      {isPending && <Loader2 className="animate-spin" aria-hidden />}
      {isPending && pendingText ? pendingText : children}
    </Button>
  );
}
