import { DateInput, DateSegment } from "@/components/tailgrids/core/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/components/tailgrids/core/date-picker";
import { DatePicker as OtherDatePicker } from "@/components/ui/date-picker";

export function Page({ props }) {
  return (
    <div>
      <DatePicker isDisabled>
        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerPopover />
      </DatePicker>

      <DatePicker isReadOnly>
        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerPopover />
      </DatePicker>

      <DatePicker isRequired>
        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerPopover />
      </DatePicker>

      <DatePicker isInvalid>
        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerPopover />
      </DatePicker>

      <OtherDatePicker disabled>Other library</OtherDatePicker>

      <DatePicker {...props}>Spread</DatePicker>
    </div>
  );
}
