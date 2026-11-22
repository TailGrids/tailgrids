"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function InputWithLabelAndHintPreview() {
  return (
    <TextField className="mx-auto w-full max-w-sm">
      <FieldLabel>Full Name</FieldLabel>
      <Input placeholder="John Doe" />
      <FieldDescription>Must be 3-20 characters long</FieldDescription>
    </TextField>
  );
}
