"use client";

import { FieldError, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function TextFieldWithValidation() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TextField minLength={2} isRequired>
        <FieldLabel>Full name</FieldLabel>
        <Input placeholder="Enter your full name" />
        <FieldError>Full name must be at least 2 characters long.</FieldError>
      </TextField>
    </div>
  );
}
