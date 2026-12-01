"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";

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
