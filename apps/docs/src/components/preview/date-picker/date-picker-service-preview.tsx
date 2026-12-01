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
import { CalendarDate, getLocalTimeZone } from "@internationalized/date";
import { ClockThree } from "@tailgrids/icons";
import { useState } from "react";
import { useDateFormatter } from "react-aria";
import { cn } from "@/utils/cn";

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM"
];

export default function DatePickerServiceBookingPreview() {
  const [date, setDate] = useState<CalendarDate | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const formatter = useDateFormatter({ dateStyle: "long" });

  return (
    <div className="flex w-full flex-col items-center gap-8 p-4">
      <div className="w-full max-w-xs">
        <DatePicker
          value={date}
          onChange={v => {
            setDate(v as CalendarDate | null);
            setTime(null);
          }}
        >
          <FieldLabel>Select Service Date</FieldLabel>
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <DatePickerPopover>
            <Calendar aria-label="Service date" />
          </DatePickerPopover>
        </DatePicker>

        {date && (
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-title">
              <ClockThree className="size-4" />
              Available Time Slots
            </div>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map(slot => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-sm font-medium transition-all",
                    time === slot
                      ? "border-ring bg-primary text-primary-foreground"
                      : "border-input bg-background text-title hover:border-muted-foreground"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        {date && time && (
          <FieldDescription className="mt-4 text-sm">
            Service scheduled for{" "}
            {formatter.format(date.toDate(getLocalTimeZone()))} at {time}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}
