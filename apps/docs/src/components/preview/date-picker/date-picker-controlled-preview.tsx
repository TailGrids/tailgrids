"use client";

import { Calendar } from "@/registry/core/calendar";
import { DateInput, DateSegment } from "@/registry/core/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/registry/core/date-picker";
import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { CalendarDate, getLocalTimeZone } from "@internationalized/date";
import { useState } from "react";
import { useDateFormatter } from "react-aria";

export default function DatePickerControlledPreview() {
  const [date, setDate] = useState<CalendarDate | null>(null);
  const formatter = useDateFormatter({ dateStyle: "full" });

  return (
    <div className="w-full max-w-xs">
      <DatePicker value={date} onChange={setDate}>
        <FieldLabel>Event Date</FieldLabel>

        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>

        {date && (
          <FieldDescription>
            {formatter.format(date.toDate(getLocalTimeZone()))}
          </FieldDescription>
        )}

        <DatePickerPopover>
          <Calendar aria-label="Event date" />
        </DatePickerPopover>
      </DatePicker>
    </div>
  );
}
