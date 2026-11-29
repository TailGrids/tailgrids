import {
  NumberField,
  NumberFieldAction,
  NumberFieldGroup
} from "@/components/tailgrids/number-field";
import { NumberField as AriaNumberField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <NumberField invalid required disabled readOnly>
        <NumberFieldGroup className="border-input hover:bg-accent focus:ring-ring/20">
          <NumberFieldAction slot="decrement" />
        </NumberFieldGroup>
      </NumberField>
      <NumberField disabled={busy} />
      <NumberField {...props} />
      <AriaNumberField isInvalid />
    </div>
  );
}
