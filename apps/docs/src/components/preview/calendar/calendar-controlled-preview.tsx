"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { CalendarDate } from "@internationalized/date";
import { useState } from "react";

export default function CalendarControlledPreview() {
  const [value, setValue] = useState<CalendarDate | null>(
    new CalendarDate(2026, 7, 4)
  );

  return (
    <div className="flex justify-center p-6">
      <div className="space-y-4">
        <Calendar
          aria-label="Controlled event date"
          value={value}
          onChange={setValue}
        />

        <p className="text-center text-sm text-muted-foreground">
          Selected: {value ? value.toString() : "None"}
        </p>
      </div>
    </div>
  );
}
