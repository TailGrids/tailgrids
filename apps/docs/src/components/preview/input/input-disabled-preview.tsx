"use client";

import { FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

export default function InputDisabledPreview() {
  return (
    <TextField isDisabled className="mx-auto w-full max-w-sm">
      <FieldLabel>Disabled</FieldLabel>
      <Input placeholder="Disabled input" />
      <FieldDescription>This input cannot be edited.</FieldDescription>
    </TextField>
  );
}
