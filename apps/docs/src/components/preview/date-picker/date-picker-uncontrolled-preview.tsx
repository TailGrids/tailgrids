"use client";

import { Calendar } from "@/registry/ui/calendar";
import { DateInput, DateSegment } from "@/registry/ui/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/registry/ui/date-picker";
import { FieldLabel } from "@/registry/ui/field";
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
