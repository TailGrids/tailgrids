"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  DateField as AriaDateField,
  DateInput as AriaDateInput,
  DateSegment as AriaDateSegment,
  type DateFieldProps as AriaDateFieldProps,
  type DateInputProps as AriaDateInputProps,
  type DateSegmentProps as AriaDateSegmentProps,
  type DateValue
} from "react-aria-components";

export const dateFieldVariants = cva("flex flex-col gap-1.5");

export interface DateFieldProps<
  T extends DateValue
> extends AriaDateFieldProps<T> {}

export function DateField<T extends DateValue>({
  className,
  ...props
}: DateFieldProps<T>) {
  return (
    <AriaDateField
      data-slot="date-field"
      className={renderProps =>
        cn(
          dateFieldVariants(),
          typeof className === "function" ? className(renderProps) : className
        )
      }
      {...props}
    />
  );
}

export const dateInputVariants = cva(
  "flex max-w-full items-center gap-1 rounded-lg border bg-background px-4 py-2.5 text-title outline-none peer data-focus-within:ring-4 data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:opacity-50 dark:bg-input/30",
  {
    variants: {
      state: {
        default:
          "border-input data-focus-within:border-ring/50 data-focus-within:ring-ring/20 data-invalid:border-destructive data-invalid:data-focus-within:ring-destructive/20",
        success: "border-success data-focus-within:ring-success/20"
      }
    },
    defaultVariants: {
      state: "default"
    }
  }
);

export interface DateInputProps
  extends
    Omit<AriaDateInputProps, "className">,
    VariantProps<typeof dateInputVariants> {
  className?: string;
}

export function DateInput({
  state = "default",
  className,
  ...props
}: DateInputProps) {
  return (
    <AriaDateInput
      data-slot="date-input"
      className={cn(dateInputVariants({ state }), className)}
      {...props}
    />
  );
}

export const dateSegmentVariants = cva(
  "inline-flex min-w-5 items-center justify-center rounded-sm px-0.5 py-0.5 caret-transparent outline-none [-webkit-tap-highlight-color:transparent] data-[type=literal]:min-w-0 data-[type=literal]:px-0 data-[type=literal]:py-0",
  {
    variants: {
      isPlaceholder: {
        true: "text-muted-foreground"
      },
      isDisabled: {
        true: "opacity-50"
      },
      isFocused: {
        true: "bg-ring/20 text-title"
      }
    },
    defaultVariants: {
      isPlaceholder: false,
      isDisabled: false,
      isFocused: false
    }
  }
);

export interface DateSegmentProps extends AriaDateSegmentProps {}

export function DateSegment({ className, ...props }: DateSegmentProps) {
  return (
    <AriaDateSegment
      data-slot="date-segment"
      className={renderProps =>
        cn(
          dateSegmentVariants({
            isPlaceholder: renderProps.isPlaceholder,
            isDisabled: renderProps.isDisabled,
            isFocused: renderProps.isFocused
          }),
          typeof className === "function" ? className(renderProps) : className
        )
      }
      {...props}
    />
  );
}

export type { DateValue };
