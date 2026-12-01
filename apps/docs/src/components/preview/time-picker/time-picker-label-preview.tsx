"use client";

import { buttonVariants } from "@/components/tailgrids/button";
import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { TimePicker, TimePickerTrigger } from "@/components/tailgrids/time-picker";
import { useState } from "react";
import { useDateFormatter } from "react-aria";

export default function TimePickerLabelPreview() {
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const formatter = useDateFormatter({ timeStyle: "short" });

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="flex w-full max-w-xs flex-col gap-2">
        <FieldLabel>Select Meeting Time</FieldLabel>

        <TimePicker onSelect={setSelectedTime}>
          <TimePickerTrigger
            className={buttonVariants({
              appearance: "outline",
              className: "w-full justify-start"
            })}
          >
            {selectedTime ? formatter.format(selectedTime) : "Pick a time"}
          </TimePickerTrigger>
        </TimePicker>

        {selectedTime && (
          <FieldDescription className="mt-2 text-sm">
            Selected: {formatter.format(selectedTime)}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}
