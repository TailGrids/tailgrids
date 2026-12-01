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
