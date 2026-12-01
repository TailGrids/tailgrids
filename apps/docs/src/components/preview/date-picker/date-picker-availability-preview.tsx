"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/components/tailgrids/date-picker";
import { FieldDescription } from "@/components/tailgrids/field";
import {
  CalendarDate,
  type DateValue,
  getLocalTimeZone,
  isWeekend,
  today
} from "@internationalized/date";
import { useMemo, useState } from "react";
import { useDateFormatter, useLocale } from "react-aria";

export default function DatePickerWithAvailabilityPreview() {
  const { locale } = useLocale();
  const [date, setDate] = useState<CalendarDate | null>(null);
  const formatter = useDateFormatter({ dateStyle: "full" });

  const now = today(getLocalTimeZone());

  const availableDates = useMemo(() => {
    const dates: CalendarDate[] = [];
    let current = now;
    for (let i = 0; i < 60; i++) {
      if (!isWeekend(current, locale)) {
        dates.push(current);
      }
      current = current.add({ days: 1 });
    }
    return dates;
  }, [now, locale]);

  const isDateAvailable = (d: DateValue) =>
    availableDates.some(a => a.compare(d) === 0);

  const isDateUnavailable = (d: DateValue) => !isDateAvailable(d);

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker
          value={date}
          onChange={setDate}
          isDateUnavailable={isDateUnavailable}
          minValue={now}
        >
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <DatePickerPopover>
            <Calendar
              aria-label="Check availability"
              minValue={now}
              isDateUnavailable={isDateUnavailable}
            />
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
