"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { getLocalTimeZone, today } from "@internationalized/date";

export default function CalendarDefaultValuePreview() {
  const defaultDate = today(getLocalTimeZone()).add({ days: 2 });

  return (
    <div className="flex justify-center p-6">
      <Calendar
        aria-label="Default appointment date"
        defaultValue={defaultDate}
      />
    </div>
  );
}
