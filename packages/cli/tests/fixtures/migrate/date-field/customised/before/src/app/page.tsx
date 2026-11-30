import { DateField, DateInput, DateSegment } from "@/components/tailgrids/core/date-field";
import { Label } from "@/components/tailgrids/core/label";
import { DateField as OtherDateField } from "@/components/ui/date-field";

export function Page({ props }) {
  return (
    <div>
      <DateField invalid>
        <Label>Invalid</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField required>
        <Label>Required</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField disabled>
        <Label>Disabled</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField readOnly>
        <Label>Read only</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField orientation="horizontal">
        <Label>Horizontal</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField>
        <DateInput state="error">{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField>
        <DateInput state="success">{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <OtherDateField invalid>Other library</OtherDateField>

      <DateField {...props}>Spread</DateField>
    </div>
  );
}
