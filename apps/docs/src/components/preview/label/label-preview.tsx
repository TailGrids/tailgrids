"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function LabelPreview() {
  return (
    <TextField className="w-sm">
      <FieldLabel>Email Address:</FieldLabel>
      <Input type="email" placeholder="Enter your email" className="w-full" />
    </TextField>
  );
}
