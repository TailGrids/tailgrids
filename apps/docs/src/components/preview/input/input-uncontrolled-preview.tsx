"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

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
