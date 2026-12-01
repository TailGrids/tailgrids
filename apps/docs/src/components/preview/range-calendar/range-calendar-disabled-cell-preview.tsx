"use client";

import { RangeCalendar } from "@/components/tailgrids/range-calendar";
import { getLocalTimeZone, today } from "@internationalized/date";

export default function RangeCalendarDisabledCellPreview() {
  const now = today(getLocalTimeZone());

  return (
    <div className="flex justify-center p-6">
      <RangeCalendar
        aria-label="Disabled days"
        minValue={now}
        maxValue={now.add({ days: 7 })}
      />
    </div>
  );
}
