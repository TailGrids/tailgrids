"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Input as AriaInput,
  type InputProps as AriaInputProps
} from "react-aria-components";

const inputStyles = cva(
  "bg-background dark:bg-input/30 peer max-w-full rounded-lg border px-4 py-2.5 text-title placeholder:text-muted-foreground focus:ring-4 disabled:border-border disabled:opacity-50 disabled:placeholder:opacity-50 disabled:cursor-not-allowed outline-none data-invalid:border-destructive data-invalid:ring-destructive/20",
  {
    variants: {
      state: {
        default:
          "focus:border-ring/50 focus:ring-input-primary-focus-border/20 border-input data-invalid:border-destructive data-invalid:focus:ring-destructive/20",
        error:
          "border-destructive focus:ring-destructive/20",
        success:
          "border-success focus:ring-success/20"
      }
    }
  }
);

export interface InputProps
  extends AriaInputProps, VariantProps<typeof inputStyles> {}

export function Input({
  state = "default",
  className,
  ...inputProps
}: InputProps) {
  return (
    <AriaInput
      className={cn(inputStyles({ state }), className)}
      {...inputProps}
    />
  );
}

export const localTweak = true;
