"use client";

import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import {
  TimeField as AriaTimeField,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue
} from "react-aria-components";

export const timeFieldVariants = cva("flex flex-col gap-1.5");

export interface TimeFieldProps<
  T extends TimeValue
> extends AriaTimeFieldProps<T> {}

export function TimeField<T extends TimeValue>({
  className,
  ...props
}: TimeFieldProps<T>) {
  return (
    <AriaTimeField
      data-slot="time-field"
      className={renderProps =>
        cn(
          timeFieldVariants(),
          typeof className === "function" ? className(renderProps) : className
        )
      }
      {...props}
    />
  );
}

export type { TimeValue };
