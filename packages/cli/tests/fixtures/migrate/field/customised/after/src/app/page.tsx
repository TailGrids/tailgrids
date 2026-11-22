import {
  FieldGroup,
  FieldLabel,
  FieldSet
} from "@/components/tailgrids/core/field";
import { FieldGroup as UIFieldGroup } from "@/components/ui/field";

export function Page({ props, busy }) {
  return (
    <div>
      <FieldSet hasCheckboxGroup>
        <FieldGroup disabled>
          <FieldLabel className="text-input-label-text text-text-100">Name</FieldLabel>
        </FieldGroup>
      </FieldSet>
      <FieldSet hasRadioGroup />
      <FieldGroup readOnly className="text-input-error text-text-50 text-input-disabled-text" />
      <FieldGroup disabled={busy} />
      <FieldSet {...props} />
      <UIFieldGroup disabled />
    </div>
  );
}
