"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/components/tailgrids/date-picker";
import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import {
  CalendarDate,
  DateValue,
  getLocalTimeZone,
  isWeekend,
  today
} from "@internationalized/date";
import { useState } from "react";
import { useDateFormatter, useLocale } from "react-aria";
import { cn } from "@/utils/cn";

const DELIVERY_OPTIONS = [
  { label: "Standard (3–5 days)", minDays: 3, maxDays: 5 },
  { label: "Express (1–2 days)", minDays: 1, maxDays: 2 }
] as const;

export default function DatePickerDeliveryEstimatePreview() {
  const { locale } = useLocale();
  const [date, setDate] = useState<CalendarDate | null>(null);
  const [delivery, setDelivery] = useState<
    (typeof DELIVERY_OPTIONS)[number] | null
  >(null);
  const formatter = useDateFormatter({ dateStyle: "long" });

  const now = today(getLocalTimeZone());
  const minDate = now.add({ days: 3 });
  const maxDate = now.add({ months: 1 });

  const isDateUnavailable = (d: DateValue) =>
    isWeekend(d, locale) ||
    (d as CalendarDate).compare(now.add({ days: 3 })) < 0;

  const deliveryEstimate =
    date && delivery ? date.add({ days: delivery.minDays }) : null;

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker
          value={date}
          onChange={v => {
            setDate(v as CalendarDate | null);
            setDelivery(null);
          }}
          minValue={minDate}
          maxValue={maxDate}
          isDateUnavailable={isDateUnavailable}
        >
          <FieldLabel>Delivery Date</FieldLabel>
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <DatePickerPopover>
            <Calendar
              aria-label="Delivery date"
              minValue={minDate}
              maxValue={maxDate}
              isDateUnavailable={isDateUnavailable}
            />
          </DatePickerPopover>
        </DatePicker>

        {date && (
          <div className="mt-6">
            <FieldLabel className="mb-2 text-xs tracking-wide text-muted-foreground uppercase">
              Shipping Speed
            </FieldLabel>
            <div className="flex flex-col gap-2">
              {DELIVERY_OPTIONS.map(option => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setDelivery(option)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all",
                    delivery?.label === option.label
                      ? "border-ring bg-primary/10 text-title"
                      : "border-input bg-background text-foreground hover:border-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-full border-2",
                      delivery?.label === option.label
                        ? "border-ring bg-ring"
                        : "border-input"
                    )}
                  >
                    {delivery?.label === option.label && (
                      <span className="size-1.5 rounded-full bg-primary-foreground" />
                    )}
                  </span>
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {deliveryEstimate && (
          <FieldDescription className="mt-4 text-sm">
            Arrives by{" "}
            {formatter.format(deliveryEstimate.toDate(getLocalTimeZone()))}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}
