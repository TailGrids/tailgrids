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

export default function DatePickerBasicUsagePreview() {
  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker>
          <FieldLabel>Appointment Date</FieldLabel>

          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <FieldDescription>
            Select your preferred appointment date.
          </FieldDescription>

          <DatePickerPopover>
            <Calendar aria-label="Appointment date" />
          </DatePickerPopover>
        </DatePicker>
      </div>
    </div>
  );
}
