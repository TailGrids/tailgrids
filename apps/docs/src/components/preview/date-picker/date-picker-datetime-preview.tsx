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
import { CalendarDateTime, getLocalTimeZone } from "@internationalized/date";
import { useState } from "react";
import { useDateFormatter } from "react-aria";

export default function DatePickerWithDateTimePreview() {
  const [date, setDate] = useState<CalendarDateTime | null>(null);
  const formatter = useDateFormatter({
    dateStyle: "full",
    timeStyle: "short"
  });

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker
          value={date}
          onChange={setDate}
          granularity="minute"
          className="gap-2"
        >
          <FieldLabel>Event Date &amp; Time</FieldLabel>

          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <FieldDescription>
            Selected:{" "}
            {date ? formatter.format(date.toDate(getLocalTimeZone())) : "None"}
          </FieldDescription>

          <DatePickerPopover>
            <Calendar aria-label="Event date" />
          </DatePickerPopover>
        </DatePicker>
      </div>
    </div>
  );
}
