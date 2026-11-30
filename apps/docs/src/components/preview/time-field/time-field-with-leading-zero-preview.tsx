"use client";

import { DateInput, DateSegment } from "@/registry/ui/date-field";
import { Description } from "@/registry/ui/description";
import { Label } from "@/registry/ui/label";
import { TimeField } from "@/registry/ui/time-field";
import { Time } from "@internationalized/date";
import { useState } from "react";

export default function TimeFieldWithLeadingZeroPreview() {
  const [value, setValue] = useState<Time | null>(new Time(9, 30));

  return (
    <TimeField value={value} onChange={setValue} shouldForceLeadingZeros>
      <Label>Meeting time</Label>
      <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      <Description>Choose a start time for the meeting.</Description>
    </TimeField>
  );
}
