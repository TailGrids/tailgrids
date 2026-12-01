"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";
import { useState } from "react";

export default function TextAreaControlledPreview() {
  const [value, setValue] = useState<string>(
    "We should follow up on this later today."
  );

  return (
    <div className="w-full max-w-md">
      <TextField>
        <FieldLabel>Controlled message</FieldLabel>
        <Textarea
          name="controlled-message"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Write something..."
        />
        <FieldDescription>
          Characters typed:{" "}
          <span className="font-medium text-title">{value.length}</span>
        </FieldDescription>
      </TextField>
    </div>
  );
}
