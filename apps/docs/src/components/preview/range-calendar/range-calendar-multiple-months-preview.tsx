"use client";

import { RangeCalendar } from "@/components/tailgrids/range-calendar";

export default function RangeCalendarMultipleMonthsPreview() {
  return (
    <div className="flex w-full justify-center px-4 py-6 sm:px-6">
      <RangeCalendar
        aria-label="Responsive range calendar"
        numberOfMonths={2}
        className="sm:max-w-2xl"
      />
    </div>
  );
}
