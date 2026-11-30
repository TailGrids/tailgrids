"use client";

import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import { useState } from "react";
import {
  Button as AriaButton,
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  MenuTrigger as AriaMenuTrigger,
  Popover as AriaPopover,
  type ButtonProps as AriaButtonProps,
  type ListBoxProps as AriaListBoxProps,
  type MenuTriggerProps as AriaMenuTriggerProps,
  type PopoverProps as AriaPopoverProps
} from "react-aria-components";

export const timePickerVariants = cva(
  "grid max-w-fit min-w-40 grid-cols-3 gap-1.5"
);

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) =>
    String(start + i).padStart(2, "0")
  );

export interface TimePickerProps extends AriaMenuTriggerProps {
  onSelect?: (date: Date) => void;
}

export function TimePicker({ children, onSelect, ...props }: TimePickerProps) {
  const [hour, setHour] = useState<string>("01");
  const [minute, setMinute] = useState<string>("00");
  const [period, setPeriod] = useState<string>("AM");

  const handleChange = (type: "hour" | "minute" | "period", value: string) => {
    const next = {
      hour: type === "hour" ? value : hour,
      minute: type === "minute" ? value : minute,
      period: type === "period" ? value : period
    };

    if (type === "hour") setHour(value);
    if (type === "minute") setMinute(value);
    if (type === "period") setPeriod(value);

    onSelect?.(toDate(next));
  };

  return (
    <AriaMenuTrigger {...props}>
      {children}
      <TimePickerPopover>
        <div data-slot="time-picker" className={timePickerVariants()}>
          <TimePickerColumn
            aria-label="Hour"
            values={range(1, 12)}
            selectedKey={hour}
            autoFocus
            onChange={value => handleChange("hour", value)}
            className="border-r border-border"
          />
          <TimePickerColumn
            aria-label="Minute"
            values={range(0, 59)}
            selectedKey={minute}
            onChange={value => handleChange("minute", value)}
            className="border-r border-border"
          />
          <TimePickerColumn
            aria-label="Period"
            values={["AM", "PM"]}
            selectedKey={period}
            onChange={value => handleChange("period", value)}
          />
        </div>
      </TimePickerPopover>
    </AriaMenuTrigger>
  );
}

export interface TimePickerTriggerProps extends AriaButtonProps {}

export function TimePickerTrigger({
  className,
  ...props
}: TimePickerTriggerProps) {
  return (
    <AriaButton
      data-slot="time-picker-trigger"
      className={cn("outline-none", className)}
      {...props}
    />
  );
}

export interface TimePickerPopoverProps extends AriaPopoverProps {}

export function TimePickerPopover({
  className,
  ...props
}: TimePickerPopoverProps) {
  return (
    <AriaPopover
      data-slot="time-picker-popover"
      className={cn(
        "rounded-xl bg-popover p-2 shadow-lg outline-none",
        className
      )}
      {...props}
    />
  );
}

export const timeColumnVariants = cva(
  "flex max-h-73 flex-col gap-1 overflow-y-auto pr-1.5 outline-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
);

export const timeColumnItemVariants = cva(
  "grid size-11.5 shrink-0 place-items-center rounded-lg text-sm text-title outline-hidden transition hover:bg-accent",
  {
    variants: {
      isSelected: {
        true: "bg-primary text-primary-foreground hover:bg-primary"
      },
      isFocused: {
        true: "bg-accent text-accent-foreground"
      }
    },
    compoundVariants: [
      {
        isSelected: true,
        isFocused: true,
        class: "bg-primary text-primary-foreground"
      }
    ],
    defaultVariants: {
      isSelected: false,
      isFocused: false
    }
  }
);

export interface TimePickerColumnProps extends AriaListBoxProps<string> {
  values: string[];
  selectedKey?: string;
  onChange?: (value: string) => void;
}

export function TimePickerColumn({
  values,
  selectedKey,
  onChange,
  className,
  ...props
}: TimePickerColumnProps) {
  return (
    <AriaListBox
      data-slot="time-picker-column"
      selectionMode="single"
      disallowEmptySelection
      shouldFocusWrap
      selectedKeys={selectedKey != null ? [selectedKey] : []}
      onSelectionChange={keys => {
        if (keys === "all") return;
        const value = [...keys][0];
        if (typeof value === "string") onChange?.(value);
      }}
      className={cn(timeColumnVariants(), className)}
      {...props}
    >
      {values.map(value => (
        <AriaListBoxItem
          key={value}
          id={value}
          textValue={value}
          data-slot="time-picker-item"
          className={({ isSelected, isFocused }) =>
            cn(timeColumnItemVariants({ isSelected, isFocused }))
          }
        >
          {value}
        </AriaListBoxItem>
      ))}
    </AriaListBox>
  );
}

type ToDateParams = {
  hour: string;
  minute: string;
  period: string;
};

function toDate({ hour, minute, period }: ToDateParams) {
  let hour24 = parseInt(hour);
  if (period === "AM" && hour24 === 12) {
    hour24 = 0; // Midnight case
  } else if (period === "PM" && hour24 !== 12) {
    hour24 += 12;
  }

  const date = new Date();
  date.setHours(hour24, parseInt(minute), 0, 0);

  return date;
}
