"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function InputUncontrolledPreview() {
  return (
    <TextField
      className="mx-auto w-full max-w-sm"
      defaultValue="Tailgrids UI is awesome"
    >
      <FieldLabel>Uncontrolled Input</FieldLabel>
      <Input placeholder="Start typing..." />
      <FieldDescription>Must be 3-20 characters long</FieldDescription>
    </TextField>
  );
}
