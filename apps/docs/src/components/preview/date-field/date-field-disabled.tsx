"use client";

import { DateField, DateInput, DateSegment } from "@/registry/ui/date-field";
import { Description } from "@/registry/ui/description";
import { Label } from "@/registry/ui/label";
import { CalendarDate } from "@internationalized/date";

export default function DateFieldDisabled() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <DateField defaultValue={new CalendarDate(2026, 6, 15)} isDisabled>
        <Label>Appointment date</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
        <Description>This field is currently disabled.</Description>
      </DateField>
    </div>
  );
}
