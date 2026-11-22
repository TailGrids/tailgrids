"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function InputDisabledPreview() {
  return (
    <TextField isDisabled className="mx-auto w-full max-w-sm">
      <FieldLabel>Disabled</FieldLabel>
      <Input placeholder="Disabled input" />
      <FieldDescription>This input cannot be edited.</FieldDescription>
    </TextField>
  );
}
