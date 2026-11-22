import { DateInput, DateSegment } from "@/components/tailgrids/core/date-field";
import { TimeField } from "@/components/tailgrids/core/time-field";
import { Label } from "@/components/tailgrids/core/label";
import { TimeField as OtherTimeField } from "@/components/ui/time-field";

export function Page({ props }) {
  return (
    <div>
      <TimeField invalid>
        <Label>Invalid</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField required>
        <Label>Required</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField disabled>
        <Label>Disabled</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </TimeField>

      <TimeField readOnly>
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
