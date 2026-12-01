"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/components/tailgrids/date-picker";
import { FieldLabel } from "@/components/tailgrids/field";
import { getLocalTimeZone, today } from "@internationalized/date";

export default function DatePickerUncontrolledPreview() {
  return (
    <div className="w-full max-w-xs">
      <DatePicker defaultValue={today(getLocalTimeZone())}>
        <FieldLabel>Event Date</FieldLabel>

        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>

        <DatePickerPopover>
          <Calendar aria-label="Event date" />
        </DatePickerPopover>
      </DatePicker>
    </div>
  );
}
