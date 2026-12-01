"use client";

import {
  FieldDescription,
  FieldError,
  FieldLabel
} from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function TextFieldWithDescription() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <TextField>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="you@example.com" />
        <FieldDescription>
          We&apos;ll never share your email with anyone.
        </FieldDescription>
        <FieldError>Please enter a valid email address.</FieldError>
      </TextField>
    </div>
  );
}
