"use client";

import { DateInput, DateSegment } from "@/registry/ui/date-field";
import { Description } from "@/registry/ui/description";
import { Label } from "@/registry/ui/label";
import { TimeField } from "@/registry/ui/time-field";

export default function TimeFieldPreview() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TimeField>
        <Label>Meeting time</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
        <Description>Choose a start time for the meeting.</Description>
      </TimeField>
    </div>
  );
}
