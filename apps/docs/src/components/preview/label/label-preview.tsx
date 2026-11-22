"use client";

import { FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function LabelPreview() {
  return (
    <TextField className="w-sm">
      <FieldLabel>Email Address:</FieldLabel>
      <Input type="email" placeholder="Enter your email" className="w-full" />
    </TextField>
  );
}
