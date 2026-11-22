"use client";

import { Calendar, type DateValue } from "@/registry/core/calendar";
import { getLocalTimeZone } from "@internationalized/date";

export default function CalendarMinMaxUnavailablePreview() {
  const isDateUnavailable = (date: DateValue) => {
    const weekday = date.toDate(getLocalTimeZone()).getDay();
    return weekday === 0 || weekday === 6;
  };

  return (
    <div className="flex justify-center p-6">
      <Calendar
        aria-label="Delivery date"
        isDateUnavailable={isDateUnavailable}
      />
    </div>
  );
}
