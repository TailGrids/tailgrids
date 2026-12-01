"use client";

import { buttonVariants } from "@/components/tailgrids/button";
import { FieldDescription } from "@/components/tailgrids/field";
import { TimePicker, TimePickerTrigger } from "@/components/tailgrids/time-picker";
import { useState } from "react";
import { useDateFormatter } from "react-aria";

export default function TimePickerPreview() {
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const formatter = useDateFormatter({ timeStyle: "short" });

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <TimePicker onSelect={setSelectedTime}>
          <TimePickerTrigger
            className={buttonVariants({
              appearance: "outline",
              className: "w-full justify-start"
            })}
          >
            {selectedTime ? formatter.format(selectedTime) : "Select Time"}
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
