"use client";

import { RangeCalendar, type DateValue } from "@/components/tailgrids/range-calendar";
import { isWeekend } from "@internationalized/date";
import { useLocale } from "react-aria-components";

export default function RangeCalendarPreview() {
  const { locale } = useLocale();

  const isDateUnavailable = (date: DateValue) => isWeekend(date, locale);

  return (
    <div className="flex justify-center p-6">
      <RangeCalendar
        aria-label="Stay dates"
        isDateUnavailable={isDateUnavailable}
      />
    </div>
  );
}
