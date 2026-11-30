"use client";

import { RangeCalendar } from "@/registry/ui/range-calendar";

export default function RangeCalendarInvalidPreview() {
  return (
    <div className="flex justify-center p-6">
      <RangeCalendar aria-label="Invalid range" isInvalid />
    </div>
  );
}
