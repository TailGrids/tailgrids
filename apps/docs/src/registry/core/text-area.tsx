"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  TextArea as TextareaPrimitive,
  type TextAreaProps as TextareaPrimitiveProps
} from "react-aria-components";

export const textareaVariants = cva(
  "peer flex h-32 w-full rounded-lg border border-input bg-background px-4 py-3.5 text-base text-title transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring/50 focus-visible:ring-4 focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50 group-data-[state=success]/field:border-success group-data-[state=success]/field:focus-visible:border-success group-data-[state=success]/field:focus-visible:ring-success/20 dark:bg-input/30",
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

export interface TextareaProps
  extends TextareaPrimitiveProps, VariantProps<typeof textareaVariants> {}

export function Textarea({
  className,
  rows = 4,
  state,
  ...props
}: TextareaProps) {
  return (
    <TextareaPrimitive
      rows={rows}
      data-slot="textarea"
      className={cn(textareaVariants({ state }), className)}
      {...props}
    />
  );
}
