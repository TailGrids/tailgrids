"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { TextField } from "@/registry/core/text-field";
import { useState } from "react";

export default function TextFieldPreview() {
  const [value, setValue] = useState("");

  return (
    <TextField value={value} onChange={setValue}>
      <FieldLabel>Full name</FieldLabel>
      <Input placeholder="Enter your full name" />
      <FieldDescription>
        Use your legal name as it appears on your ID.
      </FieldDescription>
    </TextField>
  );
}
