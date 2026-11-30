"use client";

import { FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

export default function LabelPreview() {
  return (
    <TextField className="w-sm">
      <FieldLabel>Email Address:</FieldLabel>
      <Input type="email" placeholder="Enter your email" className="w-full" />
    </TextField>
  );
}
