"use client";

import { DateField, DateInput, DateSegment } from "@/registry/ui/date-field";
import { Description } from "@/registry/ui/description";
import { Label } from "@/registry/ui/label";
import { CalendarDate } from "@internationalized/date";

export default function DateFieldWithMinMax() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <DateField
        minValue={new CalendarDate(2026, 6, 1)}
        maxValue={new CalendarDate(2026, 6, 30)}
      >
        <Label>Appointment date</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
        <Description>Available dates in June 2026.</Description>
      </DateField>
    </div>
  );
}
