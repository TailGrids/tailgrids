"use client";

import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import { Description } from "@/components/tailgrids/description";
import { Label } from "@/components/tailgrids/label";
import { TimeField } from "@/components/tailgrids/time-field";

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
