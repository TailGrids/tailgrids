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
import { CalendarDate } from "@internationalized/date";

export default function DatePickerDisabledPreview() {
  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker defaultValue={new CalendarDate(2026, 6, 15)} isDisabled>
          <FieldLabel>Appointment Date</FieldLabel>
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>
          <FieldDescription>This field is currently disabled.</FieldDescription>
          <DatePickerPopover>
            <Calendar aria-label="Appointment date" />
          </DatePickerPopover>
        </DatePicker>
      </div>
    </div>
  );
}
