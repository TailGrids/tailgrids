"use client";

import { Button } from "@/components/ui/Button";
import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import { Label } from "@/components/tailgrids/label";
import { TimeField } from "@/components/tailgrids/time-field";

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
