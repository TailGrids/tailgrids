"use client";

import { FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";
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
