"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";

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
