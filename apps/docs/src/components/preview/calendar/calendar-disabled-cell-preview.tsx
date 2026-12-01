"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { getLocalTimeZone, today } from "@internationalized/date";

export default function CalendarDisabledCellPreview() {
  const now = today(getLocalTimeZone());
  const minValue = now.add({ days: 2 });
  const maxValue = minValue.add({ days: 20 });

  return (
    <div className="flex justify-center p-6">
      <Calendar
        aria-label="Unavailable check-in date"
        defaultValue={now.add({ days: 2 })}
        minValue={minValue}
        maxValue={maxValue}
      />
    </div>
  );
}
