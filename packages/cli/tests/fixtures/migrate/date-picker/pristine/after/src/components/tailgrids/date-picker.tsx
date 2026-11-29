"use client";

import { cn } from "@/utils/cn";
import { Calendar } from "@tailgrids/icons";
import {
  Button as AriaButton,
  DatePicker as AriaDatePicker,
  Group as AriaGroup,
  Popover as AriaPopover,
  type ButtonProps as AriaButtonProps,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
  type GroupProps as AriaGroupProps,
  type PopoverProps as AriaPopoverProps
} from "react-aria-components";

export interface DatePickerProps<
  T extends DateValue
> extends AriaDatePickerProps<T> {}

export function DatePicker<T extends DateValue>({
  className,
  ...props
}: DatePickerProps<T>) {
  return (
    <AriaDatePicker
      data-slot="date-picker"
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export interface DatePickerGroupProps extends AriaGroupProps {}

export function DatePickerGroup({ className, ...props }: DatePickerGroupProps) {
  return (
    <AriaGroup
      data-slot="date-picker-group"
      className={cn("relative", className)}
      {...props}
    />
  );
}

export interface DatePickerTriggerProps extends AriaButtonProps {}

export function DatePickerTrigger({
  className,
  children,
  ...props
}: DatePickerTriggerProps) {
  return (
    <AriaButton
      slot="trigger"
      data-slot="date-picker-trigger"
      className={cn(
        "absolute top-1/2 right-5 -translate-y-1/2 rounded-full text-muted-foreground outline-offset-5 transition hover:text-title focus-visible:text-title [&>svg]:size-5",
        className
      )}
      {...props}
    >
      {children ?? <Calendar aria-hidden />}
    </AriaButton>
  );
}

export interface DatePickerPopoverProps extends AriaPopoverProps {}

export function DatePickerPopover({
  className,
  children,
  ...props
}: DatePickerPopoverProps) {
  return (
    <AriaPopover
      placement="bottom start"
      data-slot="date-picker-popover"
      className={cn("outline-none", className)}
      {...props}
    >
      {children}
    </AriaPopover>
  );
}
