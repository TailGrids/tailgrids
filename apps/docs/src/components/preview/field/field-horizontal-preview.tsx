"use client";

import { Field, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { TextField } from "@/registry/ui/text-field";

export default function FieldHorizontalPreview() {
  return (
    <div>
      <TextField className="w-full">
        <Field orientation="horizontal">
          <FieldLabel htmlFor="company">Company:</FieldLabel>
          <Input id="company" placeholder="Pimjo" />
        </Field>
      </TextField>
    </div>
  );
}
