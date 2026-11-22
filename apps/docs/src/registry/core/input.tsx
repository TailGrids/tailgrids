"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Input as InputPrimitive,
  type InputProps as InputPrimitiveProps
} from "react-aria-components";

export const inputVariants = cva(
  "peer flex w-full min-w-0 max-w-full rounded-lg border border-input bg-background px-4 py-2.5 text-base text-title transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring/50 focus-visible:ring-4 focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50 group-data-[state=success]/field:border-success group-data-[state=success]/field:focus-visible:border-success group-data-[state=success]/field:focus-visible:ring-success/20 dark:bg-input/30",
  {
    variants: {
      state: {
        default: "",
        success:
          "border-success focus-visible:border-success focus-visible:ring-success/20"
      }
    },
    defaultVariants: {
      state: "default"
    }
  }
);

export interface InputProps
  extends InputPrimitiveProps, VariantProps<typeof inputVariants> {}

export function Input({ className, state, ...props }: InputProps) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(inputVariants({ state }), className)}
      {...props}
    />
  );
}
