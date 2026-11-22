"use client";

import { FieldLabel } from "@/registry/core/field";
import { Textarea } from "@/registry/core/text-area";
import { TextField } from "@/registry/core/text-field";

export default function TextAreaRowsPreview() {
  return (
    <div className="w-full max-w-md">
      <TextField>
        <FieldLabel>Notes</FieldLabel>
        <Textarea
          name="notes"
          rows={8}
          placeholder="Use a taller textarea for longer notes..."
        />
      </TextField>
    </div>
  );
}
