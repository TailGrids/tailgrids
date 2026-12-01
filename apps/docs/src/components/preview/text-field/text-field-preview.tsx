"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";
import { useState } from "react";

export default function TextFieldPreview() {
  const [value, setValue] = useState("");

  return (
    <div>
      <TextField value={value} onChange={setValue}>
        <FieldLabel>Full name</FieldLabel>
        <Input placeholder="Enter your full name" />
        <FieldDescription>
          Use your legal name as it appears on your ID.
        </FieldDescription>
      </TextField>
    </div>
  );
}
