"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { CalendarDate } from "@internationalized/date";

export default function CalendarCellIndicatorPreview() {
  const datesWithEvents = [
    new CalendarDate(2026, 8, 7),
    new CalendarDate(2026, 8, 12),
    new CalendarDate(2026, 8, 14),
    new CalendarDate(2026, 8, 18),
    new CalendarDate(2026, 8, 22)
  ];

  return (
    <div className="flex justify-center p-6">
      <Calendar
        aria-label="Event timeline"
        defaultValue={new CalendarDate(2026, 8, 14)}
        renderCell={({ date, defaultChildren }) => {
          const hasEvent = datesWithEvents.some(
            eventDate =>
              eventDate.year === date.year &&
              eventDate.month === date.month &&
              eventDate.day === date.day
          );

          return (
            <span className="relative inline-flex size-full items-center justify-center">
              {defaultChildren}
              {hasEvent ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 size-1 rounded-full bg-primary group-data-[selected=true]:bg-primary-foreground"
                />
              ) : null}
            </span>
          );
        }}
      />
    </div>
  );
}
