"use client";

import { Field, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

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
