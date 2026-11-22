import { TimePicker, TimePickerTrigger } from "@/components/tailgrids/core/time-picker";
import { TimePicker as OtherTimePicker } from "@/components/ui/time-picker";

export function Page({ selected, onPicked }) {
  return (
    <div>
      <TimePicker onSelect={onPicked}>
        <TimePickerTrigger>Select time</TimePickerTrigger>
      </TimePicker>

      <TimePicker onSelect={selected}>
        <TimePickerTrigger className="rounded-full">Custom</TimePickerTrigger>
      </TimePicker>

      <OtherTimePicker onSelect={onPicked}>
        <TimePickerTrigger>Other library</TimePickerTrigger>
      </OtherTimePicker>
    </div>
  );
}
