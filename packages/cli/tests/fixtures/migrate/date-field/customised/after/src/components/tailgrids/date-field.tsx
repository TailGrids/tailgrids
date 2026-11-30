"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  DateField as AriaDateField,
  DateInput as AriaDateInput,
  DateSegment as AriaDateSegment,
  DateValue,
  type DateFieldProps as AriaDateFieldProps,
  type DateInputProps as AriaDateInputProps,
  type DateSegmentProps as AriaDateSegmentProps
} from "react-aria-components";

const dateFieldStyles = cva("flex gap-3 text-title", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row items-center",
      responsive:
        "flex-col @sm/field-group:flex-row @sm/field-group:items-start"
    }
  },
  defaultVariants: {
    orientation: "vertical"
  }
});

export interface DateFieldProps<T extends DateValue>
  extends
    Omit<
      AriaDateFieldProps<T>,
      "isInvalid" | "isRequired" | "isDisabled" | "isReadOnly"
    >,
    VariantProps<typeof dateFieldStyles> {
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

export function DateField<T extends DateValue>({
  className,
  orientation,
  invalid,
  required,
  disabled,
  readOnly,
  ...props
}: DateFieldProps<T>) {
  return (
    <AriaDateField
      className={cn(dateFieldStyles({ orientation }), className)}
      isInvalid={invalid}
      isRequired={required}
      isDisabled={disabled}
      isReadOnly={readOnly}
      {...props}
    />
  );
}

const dateInputStyles = cva(
  "flex items-center gap-1 bg-background dark:bg-input/30 peer max-w-full rounded-lg border px-4 py-2.5 text-title data-focus-within:ring-4 data-disabled:border-border data-disabled:opacity-50 data-disabled:cursor-not-allowed outline-none data-invalid:border-destructive data-invalid:data-focus-within:ring-destructive/20",
  {
    variants: {
      state: {
        default:
          "data-focus-within:border-ring/50 data-focus-within:ring-input-primary-focus-border/20 border-input data-invalid:border-destructive data-invalid:data-focus-within:ring-destructive/20",
        error:
          "border-destructive data-focus-within:ring-destructive/20",
        success:
          "border-success data-focus-within:ring-success/20"
      }
    }
  }
);

export interface DateInputProps
  extends AriaDateInputProps, VariantProps<typeof dateInputStyles> {}

export function DateInput({
  state = "default",
  className,
  ...props
}: DateInputProps) {
  return (
    <AriaDateInput
      className={renderProps =>
        cn(
          dateInputStyles({ state }),
          typeof className === "function" ? className(renderProps) : className
        )
      }
      {...props}
    />
  );
}

const dateSegmentStyles = cva(
  "inline-flex min-w-5 items-center justify-center rounded-sm px-0.5 py-0.5 outline-none caret-transparent [-webkit-tap-highlight-color:transparent] data-[type=literal]:min-w-0 data-[type=literal]:px-0 data-[type=literal]:py-0",
  {
    variants: {
      isPlaceholder: {
        true: "text-muted-foreground"
      },
      isDisabled: {
        true: "opacity-50"
      },
      isFocused: {
        true: "bg-input-primary-focus-border/20 text-title"
      }
    }
  }
);

export interface DateSegmentProps extends AriaDateSegmentProps {}

export function DateSegment({ className, ...props }: DateSegmentProps) {
  return (
    <AriaDateSegment
      className={renderProps =>
        cn(
          dateSegmentStyles({
            isPlaceholder: renderProps.isPlaceholder,
            isDisabled: renderProps.isDisabled,
            isFocused: renderProps.isFocused
          }),
          className
        )
      }
      {...props}
    />
  );
}
