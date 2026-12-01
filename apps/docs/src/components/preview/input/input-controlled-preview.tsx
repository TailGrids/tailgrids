"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { useId, useState } from "react";

export default function InputControlledPreview() {
  const [value, setValue] = useState("");
  const id = useId();

  return (
    <div className="mx-auto grid w-full max-w-sm gap-2">
      <FieldLabel htmlFor={id}>Controlled Input</FieldLabel>
      <Input
        id={id}
        placeholder="Start typing..."
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <FieldDescription>{value.length} characters</FieldDescription>
    </div>
  );
}
