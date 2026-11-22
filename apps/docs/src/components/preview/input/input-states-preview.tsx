"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function InputStatesPreview() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
      <TextField state="success">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="email@example.com" />
        <FieldDescription>Email is valid</FieldDescription>
      </TextField>

      <TextField isInvalid>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="email@example.com" />
        <FieldDescription>Please enter a valid email address</FieldDescription>
      </TextField>
    </div>
  );
}
