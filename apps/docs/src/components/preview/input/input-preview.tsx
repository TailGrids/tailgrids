"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";

export default function InputPreview() {
  return (
    <div className="mx-auto grid w-full max-w-sm gap-2">
      <TextField>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="Enter your email" />
        <FieldDescription>
          We&apos;ll never share your email with anyone else.
        </FieldDescription>
      </TextField>
    </div>
  );
}
