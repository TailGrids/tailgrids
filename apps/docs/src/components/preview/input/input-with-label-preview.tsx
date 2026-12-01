"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function InputWithLabelAndHintPreview() {
  return (
    <TextField className="mx-auto w-full max-w-sm">
      <FieldLabel>Full Name</FieldLabel>
      <Input placeholder="John Doe" />
      <FieldDescription>Must be 3-20 characters long</FieldDescription>
    </TextField>
  );
}
