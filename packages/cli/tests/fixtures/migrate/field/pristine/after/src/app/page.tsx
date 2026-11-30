import {
  FieldGroup,
  FieldLabel,
  FieldSet
} from "@/components/tailgrids/field";
import { FieldGroup as UIFieldGroup } from "@/components/ui/field";

export function Page({ props, busy }) {
  return (
    <div>
      <FieldSet hasCheckboxGroup>
        <FieldGroup disabled>
          <FieldLabel className="text-foreground text-muted-foreground">Name</FieldLabel>
        </FieldGroup>
      </FieldSet>
      <FieldSet hasRadioGroup />
      <FieldGroup readOnly className="text-destructive text-foreground opacity-50" />
      <FieldGroup disabled={busy} />
      <FieldSet {...props} />
      <UIFieldGroup disabled />
    </div>
  );
}
