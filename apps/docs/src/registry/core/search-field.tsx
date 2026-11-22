"use client";

import { cn } from "@/utils/cn";
import {
  SearchField as SearchFieldPrimitive,
  type SearchFieldProps as SearchFieldPrimitiveProps
} from "react-aria-components";

export interface SearchFieldProps
  extends Omit<SearchFieldPrimitiveProps, "className"> {
  className?: string;
  /**
   * Tailgrids-only success state. Controls composed inside pick it up through
   * field context; error state comes from `isInvalid`.
   */
  state?: "default" | "success";
}

export function SearchField({
  className,
  state,
  ...props
}: SearchFieldProps) {
  return (
    <SearchFieldPrimitive
      data-slot="field"
      data-state={state}
      className={cn("group/field flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}
