"use client";

import { Label } from "@/registry/ui/label";
import { TimeField } from "@/registry/ui/time-field";
import { DateInput, DateSegment } from "@/registry/ui/date-field";
import { Time } from "@internationalized/date";
import { useState } from "react";

export default function TimeFieldControlled() {
  const [time, setTime] = useState<Time | null>(new Time(17, 30));

  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TimeField value={time} onChange={setTime}>
        <Label>Meeting time</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>
    </div>
  );
}
