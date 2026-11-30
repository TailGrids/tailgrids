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
import { I18nProvider } from "react-aria-components";

export default function DatePickerInternationalPreview() {
  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <I18nProvider locale="hi-IN-u-ca-indian">
          <DatePicker>
            <FieldLabel>Appointment Date</FieldLabel>
            <DatePickerGroup>
              <DateInput>
                {segment => <DateSegment segment={segment} />}
              </DateInput>
              <DatePickerTrigger />
            </DatePickerGroup>
            <DatePickerPopover>
              <Calendar aria-label="Appointment date" />
            </DatePickerPopover>
          </DatePicker>
        </I18nProvider>
      </div>
    </div>
  );
}
