"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";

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
