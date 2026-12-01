"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";
import { useState } from "react";

export default function TextFieldControlled() {
  const [value, setValue] = useState<string>("");

  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TextField value={value} onChange={setValue}>
        <FieldLabel>Full name</FieldLabel>
        <Input placeholder="Enter your full name" />
      </TextField>
    </div>
  );
}
