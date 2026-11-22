"use client";

import { Textarea } from "@/registry/core/text-area";
import { TextField } from "@/registry/core/text-field";

export default function TextAreaPreview() {
  return (
    <TextField className="w-full max-w-md">
      <Textarea name="text-area" placeholder="Write something..." />
    </TextField>
  );
}
