"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Textarea } from "@/registry/core/text-area";
import { TextField } from "@/registry/core/text-field";

export default function TextAreaWithHintPreview() {
  return (
    <div className="w-full max-w-md">
      <TextField>
        <FieldLabel>Bio</FieldLabel>
        <Textarea placeholder="Your bio..." />
        <FieldDescription>
          Tell us a little about yourself.
        </FieldDescription>
      </TextField>
    </div>
  );
}
