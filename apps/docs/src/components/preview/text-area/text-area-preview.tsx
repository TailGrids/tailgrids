"use client";

import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";

export default function TextAreaPreview() {
  return (
    <TextField className="w-full max-w-md">
      <Textarea name="text-area" placeholder="Write something..." />
    </TextField>
  );
}
