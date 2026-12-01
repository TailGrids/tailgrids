"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function TextFieldBasicPreview() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TextField>
        <FieldLabel>Full name</FieldLabel>
        <Input placeholder="Enter your full name" />
      </TextField>
    </div>
  );
}
