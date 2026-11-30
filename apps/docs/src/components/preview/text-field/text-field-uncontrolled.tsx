"use client";

import { FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

export default function TextFieldUncontrolled() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TextField defaultValue="Jane Doe">
        <FieldLabel>Full name</FieldLabel>
        <Input placeholder="Enter your full name" />
      </TextField>
    </div>
  );
}
