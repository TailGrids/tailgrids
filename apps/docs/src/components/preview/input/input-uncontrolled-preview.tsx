"use client";

import { FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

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
