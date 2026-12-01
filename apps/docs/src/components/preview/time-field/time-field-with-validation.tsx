"use client";

import { Description } from "@/components/tailgrids/description";
import { FieldError } from "@/components/tailgrids/field";
import { Label } from "@/components/tailgrids/label";
import { TimeField } from "@/components/tailgrids/time-field";
import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import { Time } from "@internationalized/date";

export default function TimeFieldWithValidation() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-2">
      <TimeField minValue={new Time(9)} maxValue={new Time(17)}>
        <Label>Meeting Time</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
        <Description>Business hours only</Description>
        <FieldError>Must be between 9 AM and 5 PM</FieldError>
      </TimeField>
    </div>
  );
}
