"use client";

import { FieldLabel } from "@/registry/core/field";
import { Textarea } from "@/registry/core/text-area";
import { TextField } from "@/registry/core/text-field";

export default function TextAreaDisabledPreview() {
  return (
    <div className="w-full max-w-md">
      <TextField isDisabled>
        <FieldLabel>Notes</FieldLabel>
        <Textarea placeholder="Disabled textarea..." />
      </TextField>
    </div>
  );
}
