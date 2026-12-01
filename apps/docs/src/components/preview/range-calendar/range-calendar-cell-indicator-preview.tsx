"use client";

import { RangeCalendar } from "@/components/tailgrids/range-calendar";
import { CalendarDate } from "@internationalized/date";

export default function RangeCalendarCellIndicatorPreview() {
  return (
    <div className="flex justify-center p-6">
      <RangeCalendar
        aria-label="Range with indicators"
        defaultValue={{
          start: new CalendarDate(2024, 11, 12),
          end: new CalendarDate(2024, 11, 16)
        }}
        renderCell={({ date, defaultChildren }) =>
          date.day % 5 === 0 ? (
            <span className="flex flex-col items-center gap-1">
              {defaultChildren}
              <span
                aria-hidden="true"
                className="block size-1.5 rounded-full bg-primary"
              />
            </span>
          ) : (
            defaultChildren
          )
        }
      />
    </div>
  );
}
