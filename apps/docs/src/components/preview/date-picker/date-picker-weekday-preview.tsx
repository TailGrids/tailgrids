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
import {
  CalendarDate,
  DateValue,
  getLocalTimeZone,
  isWeekday,
  today
} from "@internationalized/date";
import { useMemo, useState } from "react";
import { useDateFormatter, useLocale } from "react-aria";

export default function DatePickerWeekdayOnlyPreview() {
  const { locale } = useLocale();
  const [date, setDate] = useState<CalendarDate | null>(null);
  const formatter = useDateFormatter({ dateStyle: "full" });

  const now = today(getLocalTimeZone());
  const maxDate = now.add({ months: 2 });

  const unavailableDates = useMemo(() => {
    const dates: CalendarDate[] = [];
    let current = now;
    while (current.compare(maxDate) <= 0) {
      if (!isWeekday(current, locale)) {
        dates.push(current);
      }
      current = current.add({ days: 1 });
    }
    return dates;
  }, [now, maxDate, locale]);

  const isDateUnavailable = (d: DateValue) =>
    unavailableDates.some(u => u.compare(d as CalendarDate) === 0);

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker
          value={date}
          onChange={setDate}
          minValue={now}
          maxValue={maxDate}
          isDateUnavailable={isDateUnavailable}
        >
          <FieldLabel>Business Day</FieldLabel>
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <DatePickerPopover>
            <Calendar
              aria-label="Business day"
              minValue={now}
              maxValue={maxDate}
              isDateUnavailable={isDateUnavailable}
            />
          </DatePickerPopover>
        </DatePicker>

        {date && (
          <FieldDescription className="mt-3 text-sm">
            {formatter.format(date.toDate(getLocalTimeZone()))}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}
