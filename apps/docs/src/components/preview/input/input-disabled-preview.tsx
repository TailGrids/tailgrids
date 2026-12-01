"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function InputDisabledPreview() {
  return (
    <TextField isDisabled className="mx-auto w-full max-w-sm">
      <FieldLabel>Disabled</FieldLabel>
      <Input placeholder="Disabled input" />
      <FieldDescription>This input cannot be edited.</FieldDescription>
    </TextField>
  );
}
