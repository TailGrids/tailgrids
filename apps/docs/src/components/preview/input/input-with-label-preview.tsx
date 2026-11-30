"use client";

import { FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

export default function InputWithLabelAndHintPreview() {
  return (
    <TextField className="mx-auto w-full max-w-sm">
      <FieldLabel>Full Name</FieldLabel>
      <Input placeholder="John Doe" />
      <FieldDescription>Must be 3-20 characters long</FieldDescription>
    </TextField>
  );
}
