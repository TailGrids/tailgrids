"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function DescriptionPreview() {
  return (
    <TextField className="mx-auto w-full max-w-sm">
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="Enter your email" />
      <FieldDescription>
        We will never share your email with anyone else.
      </FieldDescription>
    </TextField>
  );
}
