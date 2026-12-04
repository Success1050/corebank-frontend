"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormFieldProps = ComponentProps<"input"> & {
  label: string;
  name: string;
  errors?: string[];
  hint?: string;
};

/** Figma "Input": border #C6C9CE, 10px radius, 12px padding, 14px text. */
export const inputClass =
  "h-11 w-full min-w-0 rounded-[10px] border border-[#c6c9ce] bg-card px-3 text-sm leading-5 text-deep outline-none transition-[color,box-shadow,border-color] placeholder:text-soft focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

/** Label + input + accessible error/hint text. `type="password"` gets a show/hide toggle. */
export function FormField({ label, name, errors, hint, className, id, type, ...props }: FormFieldProps) {
  const inputId = id ?? name;
  const describedBy = errors?.length ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  const isPassword = type === "password";
  const [visible, setVisible] = useState(false);

  return (
    <div className={cn("grid gap-1", className)}>
      <Label htmlFor={inputId} className="text-sm leading-5 font-medium text-deep">
        {label}
      </Label>
      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={errors?.length ? true : undefined}
          aria-describedby={describedBy}
          className={cn(inputClass, isPassword && "pr-11")}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-[10px] text-mid outline-none hover:text-deep focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        )}
      </div>
      {errors?.length ? (
        <p id={`${inputId}-error`} className="text-sm text-destructive">
          {errors[0]}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
