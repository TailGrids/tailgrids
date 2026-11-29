"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  TextAreaProps as AriaTextAreaProps,
  TextArea as AriaTextAria
} from "react-aria-components";

const textAreaStyles = cva(
  "bg-background dark:bg-input/30 peer w-full border px-4 py-3.5 text-title outline-none rounded-lg placeholder:text-muted-foreground focus:ring-4 disabled:border-border disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-50 disabled:placeholder:opacity-50 data-invalid:border-destructive data-invalid:ring-destructive/20",
  {
    variants: {
      state: {
        default:
          "focus:border-ring/50 focus:ring-input-primary-focus-border/20 border-border",
        error:
          "border-destructive focus:ring-destructive/20",
        success:
          "border-success focus:ring-success/20"
      }
    }
  }
);

export interface TextAreaProps
  extends AriaTextAreaProps, VariantProps<typeof textAreaStyles> {}

export function TextArea({
  className,
  rows = 4,
  state = "default",
  ...props
}: TextAreaProps) {
  return (
    <AriaTextAria
      rows={rows}
      className={cn(textAreaStyles({ state }), className)}
      {...props}
    />
  );
}

export const localTweak = true;
