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
import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
import { useState } from "react";

export default function DatePickerWithConstraintsPreview() {
  const [date, setDate] = useState<CalendarDate | null>(null);
  const now = today(getLocalTimeZone());
  const minDate = now;
  const maxDate = now.add({ months: 3 });

  return (
    <div className="w-full max-w-xs">
      <DatePicker
        value={date}
        onChange={setDate}
        minValue={minDate}
        maxValue={maxDate}
        isRequired
      >
        <FieldLabel>Appointment Date</FieldLabel>

        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>

        <FieldDescription>Book within the next 3 months</FieldDescription>

        <DatePickerPopover>
          <Calendar
            aria-label="Appointment date"
            minValue={minDate}
            maxValue={maxDate}
          />
        </DatePickerPopover>
      </DatePicker>
    </div>
  );
}
