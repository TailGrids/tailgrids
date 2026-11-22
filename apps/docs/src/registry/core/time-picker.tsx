"use client";

import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import { useState, type ReactNode } from "react";
import {
  Button,
  MenuTrigger,
  Popover,
  type ButtonProps
} from "react-aria-components";
import { useMenuTriggerState } from "react-stately";

export const timePickerVariants = cva(
  "grid max-w-fit min-w-40 grid-cols-3 gap-1.5 divide-x divide-border"
);

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) =>
    String(start + i).padStart(2, "0")
  );

export interface TimePickerProps {
  children: ReactNode;
  onSelect?: (data: Date) => void;
}

export function TimePicker({ children, onSelect }: TimePickerProps) {
  const triggerState = useMenuTriggerState({});

  const [hour, setHour] = useState<string>("01");
  const [minute, setMinute] = useState<string>("00");
  const [period, setPeriod] = useState<string>("AM");

  const handleChange = (type: "hour" | "minute" | "period", value: string) => {
    if (type === "hour") setHour(value);
    if (type === "minute") setMinute(value);
    if (type === "period") setPeriod(value);

    const final = {
      hour: type === "hour" ? value : hour,
      minute: type === "minute" ? value : minute,
      period: type === "period" ? value : period
    };

    const date = toDate({
      hour: final.hour,
      minute: final.minute,
      period: final.period
    });

    onSelect?.(date);
    triggerState.close();
  };

  return (
    <MenuTrigger>
      {children}
      <Popover
        data-slot="time-picker-popover"
        className="rounded-xl border border-border bg-popover p-2 shadow-lg outline-none"
      >
        <div data-slot="time-picker" className={timePickerVariants()}>
          <TimeColumn
            values={range(1, 12)}
            onChange={v => handleChange("hour", v)}
          />
          <TimeColumn
            values={range(0, 59)}
            onChange={v => handleChange("minute", v)}
          />
          <TimeColumn
            values={["AM", "PM"]}
            onChange={v => handleChange("period", v)}
          />
        </div>
      </Popover>
    </MenuTrigger>
  );
}

export const timeColumnVariants = cva(
  "flex max-h-73 flex-col gap-1 overflow-y-auto pr-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
);

export const timeColumnItemVariants = cva(
  "grid size-11.5 shrink-0 place-items-center rounded-lg text-sm text-title transition hover:bg-accent",
  {
    variants: {
      isSelected: {
        true: "bg-primary text-primary-foreground hover:bg-primary"
      }
    },
    defaultVariants: {
      isSelected: false
    }
  }
);

function TimeColumn({
  values,
  onChange
}: {
  values: string[];
  onChange?: (value: string) => void;
}) {
  const [selected, setSelected] = useState(values[0]);

  return (
    <div data-slot="time-picker-column" className={timeColumnVariants()}>
      {values.map(value => (
        <button
          key={value}
          type="button"
          data-slot="time-picker-item"
          data-selected={selected === value || undefined}
          onClick={() => {
            setSelected(value);
            onChange?.(value);
          }}
          className={cn(
            timeColumnItemVariants({ isSelected: selected === value })
          )}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

export function TimePickerTrigger({ className, ...props }: ButtonProps) {
  return (
    <Button
      data-slot="time-picker-trigger"
      className={cn("outline-none", className)}
      {...props}
    />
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
