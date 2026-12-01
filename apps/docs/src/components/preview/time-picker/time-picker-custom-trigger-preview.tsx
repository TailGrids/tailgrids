"use client";

import { FieldDescription } from "@/components/tailgrids/field";
import { TimePicker, TimePickerTrigger } from "@/components/tailgrids/time-picker";
import { ClockThree } from "@tailgrids/icons";
import { useState } from "react";
import { useDateFormatter } from "react-aria";

export default function TimePickerCustomTriggerPreview() {
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const formatter = useDateFormatter({ timeStyle: "short" });

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="flex flex-col items-center">
        <TimePicker onSelect={setSelectedTime}>
          <TimePickerTrigger className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-primary-foreground outline-none transition hover:bg-primary/70 focus-visible:ring-2 focus-visible:ring-ring/20 focus-visible:ring-offset-2">
            <ClockThree className="size-4" />

            <span className="font-medium">
              {selectedTime ? formatter.format(selectedTime) : "Schedule Now"}
            </span>
          </TimePickerTrigger>
        </TimePicker>

        {selectedTime && (
          <FieldDescription className="mt-4 text-sm">
            Selected: {formatter.format(selectedTime)}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}
