"use client";

import { FieldDescription, FieldError, FieldLabel } from "@/registry/core/field";
import { Textarea } from "@/registry/core/text-area";
import { TextField } from "@/registry/core/text-field";

export default function TextAreaStatesPreview() {
  return (
    <div className="grid w-full gap-6">
      <TextField>
        <FieldLabel>Default</FieldLabel>
        <Textarea name="state-default" placeholder="Default textarea state" />
      </TextField>

      <TextField state="success">
        <FieldLabel>Success</FieldLabel>
        <Textarea name="state-success" placeholder="Success textarea state" />
        <FieldDescription>Saved successfully.</FieldDescription>
      </TextField>

      <TextField isInvalid>
        <FieldLabel>Error</FieldLabel>
        <Textarea name="state-error" placeholder="Error textarea state" />
        <FieldError>Please fix the highlighted issue.</FieldError>
      </TextField>
    </div>
  );
}
