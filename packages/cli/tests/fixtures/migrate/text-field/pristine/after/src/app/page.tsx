import { TextField } from "@/components/tailgrids/text-field";
import { TextField as AriaTextField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <TextField isInvalid isRequired>
        <span>Name</span>
      </TextField>
      <TextField isDisabled isReadOnly orientation="horizontal" />
      <TextField isDisabled={busy} isInvalid={!busy} />
      <TextField orientation="responsive" {...props} />
      <AriaTextField isInvalid />
    </div>
  );
}
