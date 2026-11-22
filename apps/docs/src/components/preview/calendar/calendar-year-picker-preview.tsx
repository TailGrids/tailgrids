"use client";

import { Calendar } from "@/registry/core/calendar";

export default function CalendarYearPickerPreview() {
  return (
    <div className="flex justify-center p-6">
      <Calendar aria-label="Birth date" captionLayout="dropdown" />
    </div>
  );
}
