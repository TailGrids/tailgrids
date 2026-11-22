"use client";

import { buttonVariants } from "@/registry/core/button";
import { TimePicker, TimePickerTrigger } from "@/registry/core/time-picker";
import { useState } from "react";
import { Label } from "react-aria-components";

export default function TimePickerLabelPreview() {
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-2">
      <Label className="text-sm font-medium text-title">
        Select Meeting Time
      </Label>

      <TimePicker onSelect={setSelectedTime}>
        <TimePickerTrigger
          className={buttonVariants({
            appearance: "outline",
            className: "min-w-37.5 justify-start"
          })}
        >
          {selectedTime ? formatTime(selectedTime) : "Pick a time"}
        </TimePickerTrigger>
      </TimePicker>

      <p className="text-sm text-muted-foreground">
        Selected: {selectedTime ? formatTime(selectedTime) : "No time selected"}
      </p>
    </div>
  );
}

function formatTime(time: Date) {
  return time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
