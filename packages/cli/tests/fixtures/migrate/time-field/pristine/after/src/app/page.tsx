import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import { TimeField } from "@/components/tailgrids/time-field";
import { Label } from "@/components/tailgrids/label";
import { TimeField as OtherTimeField } from "@/components/ui/time-field";

export function Page({ props }) {
  return (
    <div>
      <TimeField isInvalid>
        <Label>Invalid</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField isRequired>
        <Label>Required</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField isDisabled>
        <Label>Disabled</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField isReadOnly>
        <Label>Read only</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField orientation="horizontal">
        <Label>Horizontal</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <OtherTimeField invalid>Other library</OtherTimeField>

      <TimeField {...props}>Spread</TimeField>
    </div>
  );
}
