import {
  NumberField,
  NumberFieldAction,
  NumberFieldGroup
} from "@/components/tailgrids/core/number-field";
import { NumberField as AriaNumberField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <NumberField isInvalid isRequired isDisabled isReadOnly>
        <NumberFieldGroup className="border-input hover:bg-accent focus:ring-ring/20">
          <NumberFieldAction slot="decrement" />
        </NumberFieldGroup>
      </NumberField>
      <NumberField isDisabled={busy} />
      <NumberField {...props} />
      <AriaNumberField isInvalid />
    </div>
  );
}
