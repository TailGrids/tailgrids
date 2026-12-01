"use client";

import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/components/tailgrids/date-picker";
import { Calendar } from "@/components/tailgrids/calendar";
import { FieldDescription } from "@/components/tailgrids/field";
import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
import { useState } from "react";
import { useDateFormatter } from "react-aria";

export default function DatePickerBasicPreview() {
  const [date, setDate] = useState<CalendarDate | null>(
    today(getLocalTimeZone())
  );
  const formatter = useDateFormatter({ dateStyle: "full" });

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker value={date} onChange={setDate}>
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <DatePickerPopover>
            <Calendar aria-label="Select date" />
          </DatePickerPopover>
        </DatePicker>

        {date && (
          <FieldDescription className="mt-4 text-sm">
            Selected: {formatter.format(date.toDate(getLocalTimeZone()))}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}
