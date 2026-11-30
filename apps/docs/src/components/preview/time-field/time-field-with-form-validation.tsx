"use client";

import { Button } from "@/components/ui/Button";
import { DateInput, DateSegment } from "@/registry/ui/date-field";
import { Label } from "@/registry/ui/label";
import { TimeField } from "@/registry/ui/time-field";

export default function TimeFieldWithFormValidation() {
  return (
    <div>
      <form>
        <TimeField
          name="meeting_time"
          isRequired
          validationBehavior="native"
          validate={v => {
            if (v && v.hour < 8) return "Too early!";
            return null;
          }}
        >
          <Label>Meeting time</Label>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
        </TimeField>
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}
