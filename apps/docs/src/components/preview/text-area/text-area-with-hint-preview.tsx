"use client";

import { FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Textarea } from "@/registry/ui/text-area";
import { TextField } from "@/registry/ui/text-field";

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
