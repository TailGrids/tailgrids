"use client";

import {
  FieldDescription,
  FieldError,
  FieldLabel
} from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function FieldWithInputPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-10 p-4">
      <TextField className="w-full" defaultValue="John Doe">
        <FieldLabel htmlFor="full-name">Full name</FieldLabel>
        <Input id="full-name" placeholder="Enter your name" />
        <FieldDescription>
          This appears on invoices and emails.
        </FieldDescription>
      </TextField>

      <TextField className="w-full" defaultValue="jhon-doe" isInvalid>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" placeholder="Enter your username" />
        <FieldError>This username is already taken.</FieldError>
      </TextField>
    </div>
  );
}
