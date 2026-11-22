import { DateField, DateInput, DateSegment } from "@/components/tailgrids/core/date-field";
import { Label } from "@/components/tailgrids/core/label";
import { DateField as OtherDateField } from "@/components/ui/date-field";

export function Page({ props }) {
  return (
    <div>
      <DateField isInvalid>
        <Label>Invalid</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField isRequired>
        <Label>Required</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField isDisabled>
        <Label>Disabled</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField isReadOnly>
        <Label>Read only</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField orientation="horizontal">
        <Label>Horizontal</Label>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField>
        <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <DateField>
        <DateInput state="success">{segment => <DateSegment segment={segment} />}</DateInput>
      </DateField>

      <OtherDateField invalid>Other library</OtherDateField>

      <DateField {...props}>Spread</DateField>
    </div>
  );
}
