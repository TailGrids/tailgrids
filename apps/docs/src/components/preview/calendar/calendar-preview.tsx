"use client";

import { Calendar, type DateValue } from "@/components/tailgrids/calendar";
import { isWeekend } from "@internationalized/date";
import { useLocale } from "react-aria-components";

export default function CalendarPreview() {
  const { locale } = useLocale();

  const isDateUnavailable = (date: DateValue) => isWeekend(date, locale);

  return (
    <div className="flex justify-center p-6">
      <Calendar
        aria-label="Appointment date"
        isDateUnavailable={isDateUnavailable}
      />
    </div>
  );
}
