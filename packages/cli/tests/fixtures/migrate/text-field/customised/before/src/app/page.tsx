import { TextField } from "@/components/tailgrids/core/text-field";
import { TextField as AriaTextField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <TextField invalid required>
        <span>Name</span>
      </TextField>
      <TextField disabled readOnly orientation="horizontal" />
      <TextField disabled={busy} invalid={!busy} />
      <TextField orientation="responsive" {...props} />
      <AriaTextField isInvalid />
    </div>
  );
}
