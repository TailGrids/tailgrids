"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps
} from "react-aria-components";

const searchFieldStyles = cva("flex gap-3", {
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

export interface SearchFieldProps
  extends
    Omit<
      AriaSearchFieldProps,
      "isInvalid" | "isRequired" | "isDisabled" | "isReadOnly"
    >,
    VariantProps<typeof searchFieldStyles> {
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

export function SearchField({
  className,
  orientation,
  invalid,
  required,
  disabled,
  readOnly,
  ...props
}: SearchFieldProps) {
  return (
    <AriaSearchField
      className={cn(searchFieldStyles({ orientation }), className)}
      isInvalid={invalid}
      isRequired={required}
      isDisabled={disabled}
      isReadOnly={readOnly}
      {...props}
    />
  );
}

export const localTweak = true;
