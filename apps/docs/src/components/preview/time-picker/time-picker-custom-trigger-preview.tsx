"use client";

import { TimePicker, TimePickerTrigger } from "@/registry/core/time-picker";
import { ClockThree } from "@tailgrids/icons";
import { useState } from "react";

export default function TimePickerCustomTriggerPreview() {
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);

  return (
    <TimePicker onSelect={setSelectedTime}>
      <TimePickerTrigger className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-primary-foreground outline-none transition hover:bg-primary/70 focus-visible:ring-2 focus-visible:ring-ring/20 focus-visible:ring-offset-2">
        <ClockThree className="size-4" />

        <span className="font-medium">
          {selectedTime ? formatTime(selectedTime) : "Schedule Now"}
        </span>
      </TimePickerTrigger>
    </TimePicker>
  );
}

function formatTime(time: Date) {
  return time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
