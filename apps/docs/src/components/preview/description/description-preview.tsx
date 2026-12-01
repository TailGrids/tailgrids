"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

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
