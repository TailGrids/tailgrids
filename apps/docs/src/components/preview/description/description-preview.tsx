"use client";

import { FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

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
