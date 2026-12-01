"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";

export default function TextAreaUncontrolledPreview() {
  return (
    <div className="w-full max-w-md">
      <TextField defaultValue="We should follow up on this later today.">
        <FieldLabel>Uncontrolled message</FieldLabel>
        <Textarea name="uncontrolled-message" placeholder="Write something..." />
        <FieldDescription>
          An uncontrolled textarea manages its own state internally, without
          external control.
        </FieldDescription>
      </TextField>
    </div>
  );
}
