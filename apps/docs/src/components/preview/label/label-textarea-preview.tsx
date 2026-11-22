"use client";

import { FieldLabel } from "@/registry/core/field";
import { Textarea } from "@/registry/core/text-area";
import { TextField } from "@/registry/core/text-field";

export default function LabelTextAreaPreview() {
  return (
    <div className="mx-auto w-full max-w-sm p-8">
      <TextField>
        <FieldLabel>Your Message</FieldLabel>
        <Textarea placeholder="Type your message here..." />
      </TextField>
    </div>
  );
}
