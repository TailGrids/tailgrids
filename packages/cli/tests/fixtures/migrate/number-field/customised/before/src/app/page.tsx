import {
  NumberField,
  NumberFieldAction,
  NumberFieldGroup
} from "@/components/tailgrids/core/number-field";
import { NumberField as AriaNumberField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <NumberField invalid required disabled readOnly>
        <NumberFieldGroup className="border-button-outline-border hover:bg-button-outline-hover-background focus:ring-button-primary-focus-ring">
          <NumberFieldAction slot="decrement" />
        </NumberFieldGroup>
      </NumberField>
      <NumberField disabled={busy} />
      <NumberField {...props} />
      <AriaNumberField isInvalid />
    </div>
  );
}
