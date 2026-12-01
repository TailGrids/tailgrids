"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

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
