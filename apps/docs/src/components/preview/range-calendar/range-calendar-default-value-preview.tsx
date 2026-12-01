"use client";

import { RangeCalendar } from "@/components/tailgrids/range-calendar";
import { CalendarDate } from "@internationalized/date";

export default function RangeCalendarDefaultValuePreview() {
  return (
    <div className="flex justify-center p-6">
      <RangeCalendar
        aria-label="Default stay range"
        defaultValue={{
          start: new CalendarDate(2024, 11, 12),
          end: new CalendarDate(2024, 11, 16)
        }}
      />
    </div>
  );
}
